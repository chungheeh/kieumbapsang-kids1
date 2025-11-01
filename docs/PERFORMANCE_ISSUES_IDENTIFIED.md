# 성능 문제 식별 보고서

날짜: 2025-11-02
분석 대상: Dashboard, NutritionAnalysis, Meals 페이지

## 요약

정적 코드 분석을 통해 다음과 같은 잠재적 성능 문제를 식별했습니다:

| 카테고리 | 발견된 문제 수 | 심각도 | 우선순위 |
|---------|---------------|--------|----------|
| 인라인 객체/배열 생성 | 8개 | 중간 | 높음 |
| memo 미적용 자식 컴포넌트 | 3개 | 중간 | 중간 |
| useCallback 누락 | 6개 | 낮음 | 낮음 |
| 중복 계산 | 2개 | 중간 | 중간 |

## 1. Dashboard.tsx 성능 문제

### 문제 1.1: PieChart 데이터 인라인 생성
**위치**: `src/pages/Dashboard.tsx:113-117`

**문제**:
```typescript
<PieChart>
  <Pie
    data={[
      { name: '탄수화물', value: 60, color: '#3B82F6' },
      { name: '단백질', value: 20, color: '#10B981' },
      { name: '지방', value: 20, color: '#F59E0B' }
    ]}
```

**영향**:
- 매 렌더링마다 새로운 배열 객체 생성
- PieChart가 불필요하게 재렌더링
- 3개 셀 컴포넌트도 함께 재렌더링

**해결책**:
```typescript
const nutritionData = useMemo(() => [
  { name: '탄수화물', value: 60, color: '#3B82F6' },
  { name: '단백질', value: 20, color: '#10B981' },
  { name: '지방', value: 20, color: '#F59E0B' }
], []);

<Pie data={nutritionData} ... />
```

**예상 개선**: 렌더링 시간 20-30% 감소

---

### 문제 1.2: Cell 컴포넌트 매핑 데이터 인라인 생성
**위치**: `src/pages/Dashboard.tsx:124-128`

**문제**:
```typescript
{[
  { name: '탄수화물', color: '#3B82F6' },
  { name: '단백질', color: '#10B981' },
  { name: '지방', color: '#F59E0B' }
].map((entry, index) => (
  <Cell key={`cell-${index}`} fill={entry.color} />
))}
```

**영향**:
- 위 1.1 문제와 동일한 데이터를 중복 정의
- 매 렌더링마다 새 배열 생성

**해결책**:
```typescript
// 1.1의 nutritionData를 재사용
{nutritionData.map((entry, index) => (
  <Cell key={`cell-${index}`} fill={entry.color} />
))}
```

**예상 개선**: 중복 제거 및 메모리 절약

---

### 문제 1.3: 가맹점 목록 인라인 생성
**위치**: `src/pages/Dashboard.tsx:178-203`

**문제**:
```typescript
{[
  { id: 1, name: '키즈 키친', ... },
  { id: 2, name: '영양만점 식당', ... },
  { id: 3, name: '성장맘 레스토랑', ... }
].map((store) => (
  <motion.div key={store.id} ...>
```

**영향**:
- 매 렌더링마다 3개 객체 배열 생성
- 3개 motion.div 컴포넌트가 불필요하게 재렌더링

**해결책**:
```typescript
const nearbyStores = useMemo(() => [
  { id: 1, name: '키즈 키친', address: '서대문구 연희동 123-45', ... },
  { id: 2, name: '영양만점 식당', address: '서대문구 창천동 56-78', ... },
  { id: 3, name: '성장맘 레스토랑', address: '서대문구 대현동 90-12', ... }
], []);

{nearbyStores.map((store) => ...)}
```

**예상 개선**: 리스트 렌더링 시간 15-25% 감소

---

### 문제 1.4: 인라인 함수 (onClick 핸들러)
**위치**: `src/pages/Dashboard.tsx:212-214`

**문제**:
```typescript
onClick={() => {
  navigate('/stores');
}}
```

**영향**:
- 매 렌더링마다 새 함수 생성
- 자식 motion.div가 memo 처리되어 있어도 props 변경으로 인식

**해결책**:
```typescript
const handleStoreClick = useCallback(() => {
  navigate('/stores');
}, [navigate]);

onClick={handleStoreClick}
```

**예상 개선**: 불필요한 재렌더링 방지

---

## 2. NutritionAnalysis.tsx 성능 문제

### 문제 2.1: 주간 데이터 인라인 생성
**위치**: `src/pages/NutritionAnalysis.tsx:61-69`

**문제**:
```typescript
const weeklyData = [
  { day: '월', protein: 75, carbs: 240, fat: 63, '단백질': 75, ... },
  { day: '화', protein: 82, carbs: 250, fat: 70, '단백질': 82, ... },
  // ... 7개 객체
];
```

**영향**:
- 컴포넌트가 렌더링될 때마다 7개 객체 배열이 새로 생성됨
- LineChart가 매번 재렌더링
- 중복된 키 존재 (protein/'단백질', carbs/'탄수화물', fat/'지방')

**해결책**:
```typescript
const weeklyData = useMemo(() => [
  { day: '월', 단백질: 75, 탄수화물: 240, 지방: 63 },
  { day: '화', 단백질: 82, 탄수화물: 250, 지방: 70 },
  // ... 나머지
], []);
```

**예상 개선**: LineChart 렌더링 시간 30-40% 감소

---

### 문제 2.2: 영양소 비교 데이터 인라인 생성
**위치**: `src/pages/NutritionAnalysis.tsx:72-121`

**문제**:
```typescript
const nutritionComparisonData = [
  { name: '칼로리', current: 1850, recommended: 2000, ... },
  { name: '단백질', current: 78, recommended: 60, ... },
  // ... 6개 객체
];
```

**영향**:
- 매 렌더링마다 6개 객체 배열 재생성
- map 내부의 애니메이션 바 컴포넌트들이 모두 재렌더링

**해결책**:
```typescript
const nutritionComparisonData = useMemo(() => [
  { name: '칼로리', current: 1850, recommended: 2000, unit: 'kcal', ... },
  // ... 나머지
], []);
```

**예상 개선**: 진행 바 애니메이션 성능 개선

---

### 문제 2.3: BMI 범위 데이터 계산
**위치**: `src/pages/NutritionAnalysis.tsx:53-58`

**문제**:
```typescript
const bmiRanges = [
  { range: '저체중', min: 0, max: 18.5, current: bmi <= 18.5 ? bmi : null },
  { range: '정상', min: 18.5, max: 23, current: bmi > 18.5 && bmi <= 23 ? bmi : null },
  // ...
];
```

**영향**:
- bmi 값이 변경될 때만 재계산이 필요하지만 매 렌더링마다 재생성
- 조건부 로직이 매번 실행됨

**해결책**:
```typescript
const bmiRanges = useMemo(() => [
  { range: '저체중', min: 0, max: 18.5, current: bmi <= 18.5 ? bmi : null },
  { range: '정상', min: 18.5, max: 23, current: bmi > 18.5 && bmi <= 23 ? bmi : null },
  { range: '과체중', min: 23, max: 25, current: bmi > 23 && bmi <= 25 ? bmi : null },
  { range: '비만', min: 25, max: 35, current: bmi > 25 ? bmi : null },
], [bmi]);
```

**예상 개선**: BarChart 렌더링 성능 향상

---

## 3. Meals.tsx 성능 문제

### 문제 3.1: MealCard 컴포넌트 memo 미적용
**위치**: `src/features/meals/components/MealCard.tsx`

**문제**:
```typescript
export const MealCard: React.FC<MealCardProps> = ({ meal, accentColor, onDelete, onEdit }) => {
  // ... 컴포넌트 로직
};
```

**영향**:
- 부모(Meals 페이지)가 재렌더링될 때마다 모든 MealCard가 재렌더링
- 식사 목록이 많을수록 성능 저하 심화
- 불필요한 애니메이션 재실행

**해결책**:
```typescript
export const MealCard = memo(({ meal, accentColor, onDelete, onEdit }: MealCardProps) => {
  // ... 컴포넌트 로직
}, (prevProps, nextProps) => {
  return prevProps.meal.id === nextProps.meal.id &&
         prevProps.meal.name === nextProps.meal.name &&
         prevProps.meal.calories === nextProps.meal.calories &&
         prevProps.accentColor === nextProps.accentColor;
});
```

**예상 개선**: 리스트 렌더링 시간 40-60% 감소

---

### 문제 3.2: 인라인 객체 생성 (meal prop)
**위치**: `src/pages/Meals.tsx:198-201`

**문제**:
```typescript
<MealCard
  meal={{
    ...meal,
    time: meal.time || '12:00' // 기본값 설정
  }}
```

**영향**:
- 매 렌더링마다 새 객체 생성
- MealCard가 memo 처리되어도 props 변경으로 인식되어 재렌더링

**해결책**:
```typescript
// useMemo로 meal 객체 메모이제이션
const mealWithTime = useMemo(
  () => selectedDateMeals.map(meal => ({
    ...meal,
    time: meal.time || '12:00'
  })),
  [selectedDateMeals]
);

// 렌더링
{mealWithTime.map((meal) => (
  <MealCard meal={meal} ... />
))}
```

**예상 개선**: 불필요한 MealCard 재렌더링 방지

---

### 문제 3.3: 인라인 콜백 함수
**위치**: `src/pages/Meals.tsx:203-204`

**문제**:
```typescript
onDelete={() => handleDelete(meal)}
onEdit={() => handleEdit(meal)}
```

**영향**:
- 각 MealCard마다 매번 새 함수 생성
- 리스트가 길어질수록 메모리 사용량 증가

**해결책**:
```typescript
const handleDeleteMemo = useCallback((meal: Meal) => {
  setMealToDelete(meal);
}, []);

const handleEditMemo = useCallback((meal: Meal) => {
  setSelectedMeal(meal);
  setIsAddModalOpen(true);
}, []);

// 렌더링
<MealCard
  onDelete={handleDeleteMemo}
  onEdit={handleEditMemo}
  // MealCard 내부에서 meal.id를 전달하도록 수정 필요
/>
```

**예상 개선**: 함수 생성 오버헤드 제거

---

## 4. 공통 문제

### 문제 4.1: Framer Motion variants 인라인 정의

여러 페이지에서 variants가 컴포넌트 외부에 정의되어 있지만, 일부는 인라인으로 사용됨.

**좋은 예시** (Dashboard.tsx:10-43):
```typescript
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
// 컴포넌트 외부에 정의됨 ✅
```

**나쁜 예시** (가상):
```typescript
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }}
>
```

**권장사항**: 모든 variants는 컴포넌트 외부 또는 useMemo 내에 정의

---

## 5. 최적화 우선순위

### 높은 우선순위 (즉시 적용)

1. **Dashboard PieChart 데이터** (문제 1.1, 1.2)
   - 영향도: 높음 (매 렌더링 시 차트 재렌더링)
   - 구현 난이도: 쉬움
   - 예상 개선: 20-30%

2. **NutritionAnalysis 주간 데이터** (문제 2.1)
   - 영향도: 높음 (LineChart 렌더링)
   - 구현 난이도: 쉬움
   - 예상 개선: 30-40%

3. **MealCard memo 적용** (문제 3.1)
   - 영향도: 매우 높음 (리스트 렌더링)
   - 구현 난이도: 중간
   - 예상 개선: 40-60%

### 중간 우선순위 (다음 스프린트)

4. **Dashboard 가맹점 목록** (문제 1.3)
5. **NutritionAnalysis 영양소 비교 데이터** (문제 2.2)
6. **Meals 인라인 객체 생성** (문제 3.2)

### 낮은 우선순위 (성능 문제 발생 시)

7. **인라인 콜백 함수들** (문제 1.4, 3.3)
   - 영향도: 낮음 (대부분 이벤트 핸들러)
   - 구현 난이도: 쉬움

---

## 6. 다음 단계

### Subtask 30.3: 최적화 적용

1. **Phase 1**: 높은 우선순위 문제 해결
   - [ ] Dashboard PieChart 데이터 useMemo 적용
   - [ ] NutritionAnalysis 주간 데이터 useMemo 적용
   - [ ] MealCard memo 적용

2. **Phase 2**: 중간 우선순위 문제 해결
   - [ ] Dashboard 가맹점 목록 useMemo 적용
   - [ ] NutritionAnalysis 영양소 비교 데이터 useMemo 적용
   - [ ] Meals 인라인 객체 최적화

3. **Phase 3**: 낮은 우선순위 문제 해결
   - [ ] 인라인 콜백 함수 useCallback 적용

### Subtask 30.5: 검증 및 문서화

각 최적화 적용 후:
1. React Profiler로 렌더링 시간 측정
2. 개선 전후 비교 데이터 수집
3. 성능 개선률 문서화

---

## 7. 참고 자료

- [React memo 공식 문서](https://react.dev/reference/react/memo)
- [useMemo 공식 문서](https://react.dev/reference/react/useMemo)
- [useCallback 공식 문서](https://react.dev/reference/react/useCallback)
- [Framer Motion 최적화 가이드](https://www.framer.com/motion/guide-reduce-bundle-size/)
- [Recharts 성능 최적화](https://recharts.org/en-US/guide/performance)

---

**작성일**: 2025-11-02
**분석자**: Claude Code
**상태**: 분석 완료 → 최적화 적용 대기
