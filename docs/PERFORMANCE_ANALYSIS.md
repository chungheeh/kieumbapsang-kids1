# Performance Analysis Guide

## React Profiler 데이터 분석 가이드

### 1. 브라우저 콘솔에서 실시간 분석

개발 서버를 실행하고 브라우저에서 http://localhost:3000을 열면, React Profiler가 자동으로 성능 데이터를 수집합니다.

#### 콘솔에서 데이터 확인

```javascript
// 전역 Performance Collector에 접근
const collector = window.__PERFORMANCE_COLLECTOR__;

// 1. 모든 수집된 메트릭 조회
collector.getMetrics();

// 2. 성능 리포트 생성 및 출력
console.log(collector.generateReport());

// 3. 특정 컴포넌트의 메트릭만 필터링
collector.getMetricsByComponent('Dashboard');
collector.getMetricsByComponent('NutritionAnalysis');
collector.getMetricsByComponent('Meals');

// 4. 평균 렌더링 시간 확인
collector.getAverageDuration(); // 전체 평균
collector.getAverageDuration('Dashboard'); // 특정 컴포넌트

// 5. 가장 느린 렌더링 찾기
const slowest = collector.getSlowestRender();
console.log('Slowest render:', slowest);

// 6. 메트릭 초기화 (새로 측정하고 싶을 때)
collector.clear();
```

#### 실시간 로그 확인

Profiler는 렌더링이 발생할 때마다 자동으로 콘솔에 로그를 출력합니다:

- ✅ **Fast render** (< 50ms): 정상적인 성능
- 🟡 **Moderate render** (50-100ms): 주의가 필요한 수준
- ⚠️ **Slow render** (> 100ms): 최적화 필요

### 2. 성능 문제 식별 체크리스트

#### 2.1 렌더링 빈도 확인

```javascript
// 특정 컴포넌트의 렌더링 횟수 확인
const dashboardMetrics = collector.getMetricsByComponent('Dashboard');
console.log(`Dashboard renders: ${dashboardMetrics.length}`);

// mount vs update 비율 확인
const mounts = dashboardMetrics.filter(m => m.phase === 'mount').length;
const updates = dashboardMetrics.filter(m => m.phase === 'update').length;
console.log(`Mounts: ${mounts}, Updates: ${updates}`);
```

**문제 패턴**:
- Update가 과도하게 많음 (불필요한 재렌더링)
- 동일한 상호작용에서 여러 번 렌더링

#### 2.2 렌더링 시간 확인

```javascript
// 컴포넌트별 평균 렌더링 시간
['Dashboard', 'NutritionAnalysis', 'Meals'].forEach(component => {
  const avg = collector.getAverageDuration(component);
  console.log(`${component} average: ${avg.toFixed(2)}ms`);
});
```

**성능 목표**:
- Fast render: < 50ms ✅
- Moderate: 50-100ms 🟡
- Slow: > 100ms ⚠️

#### 2.3 actualDuration vs baseDuration 비교

```javascript
collector.getMetrics().forEach(metric => {
  const overhead = metric.actualDuration - metric.baseDuration;
  if (overhead > 20) {
    console.warn(`High overhead in ${metric.id}: ${overhead.toFixed(2)}ms`);
  }
});
```

**문제 패턴**:
- actualDuration이 baseDuration보다 훨씬 큼
- 렌더링 과정에서 불필요한 연산이나 함수 호출이 많음

### 3. 일반적인 성능 문제 패턴

#### Pattern 1: 불필요한 재렌더링

**증상**:
- 동일한 props/state에서 반복적으로 렌더링
- update phase가 과도하게 많음

**원인**:
- 인라인 함수/객체 생성
- 부모 컴포넌트의 빈번한 재렌더링
- Context 값의 불필요한 변경

**해결책**:
- React.memo 적용
- useCallback, useMemo 사용
- Context 분리

#### Pattern 2: 느린 렌더링

**증상**:
- actualDuration > 100ms
- 사용자 상호작용 시 지연 느껴짐

**원인**:
- 복잡한 계산이 render 함수 내부에 있음
- 큰 리스트를 최적화 없이 렌더링
- 무거운 차트/애니메이션

**해결책**:
- useMemo로 계산 결과 캐싱
- 리스트 가상화 (react-window, react-virtualized)
- 코드 분할 (React.lazy, Suspense)

#### Pattern 3: 초기 마운트 지연

**증상**:
- mount phase에서 actualDuration이 높음
- 페이지 로딩이 느림

**원인**:
- 초기 데이터 로딩이 많음
- 큰 번들 사이즈
- 동기적 초기화 로직

**해결책**:
- 코드 스플리팅으로 번들 크기 감소
- 데이터 페칭 최적화 (React Query)
- Suspense로 로딩 상태 관리

### 4. 실전 분석 워크플로우

#### Step 1: 초기 측정

```javascript
// 1. 메트릭 초기화
collector.clear();

// 2. 사용자 시나리오 수행
// - 페이지 이동
// - 데이터 입력
// - 필터링/정렬
// - 모달 열기/닫기

// 3. 리포트 생성
console.log(collector.generateReport());
```

#### Step 2: 병목 현상 식별

```javascript
// 가장 느린 컴포넌트 찾기
const components = ['Dashboard', 'NutritionAnalysis', 'Meals'];
const performanceData = components.map(name => ({
  name,
  avg: collector.getAverageDuration(name),
  slowest: collector.getSlowestRender(name),
  count: collector.getMetricsByComponent(name).length
}));

console.table(performanceData);
```

#### Step 3: 개선 적용 및 재측정

```javascript
// 최적화 전 측정
const beforeMetrics = {
  avg: collector.getAverageDuration('Dashboard'),
  slowest: collector.getSlowestRender('Dashboard')
};

// [최적화 코드 적용]

// 최적화 후 측정
collector.clear();
// 동일한 시나리오 수행
const afterMetrics = {
  avg: collector.getAverageDuration('Dashboard'),
  slowest: collector.getSlowestRender('Dashboard')
};

// 비교
console.log('Before:', beforeMetrics);
console.log('After:', afterMetrics);
console.log('Improvement:', {
  avgReduction: ((beforeMetrics.avg - afterMetrics.avg) / beforeMetrics.avg * 100).toFixed(2) + '%'
});
```

### 5. React DevTools Profiler 사용

브라우저 확장 프로그램 "React Developer Tools"를 설치하면 시각적 프로파일링이 가능합니다.

#### 설치
- Chrome: https://chrome.google.com/webstore → "React Developer Tools" 검색
- Firefox: https://addons.mozilla.org → "React Developer Tools" 검색

#### 사용 방법
1. DevTools 열기 (F12)
2. "⚛️ Profiler" 탭 선택
3. 녹화 버튼 (⏺) 클릭
4. 앱에서 상호작용 수행
5. 녹화 중지
6. 결과 분석:
   - Flamegraph: 컴포넌트 트리와 렌더링 시간
   - Ranked: 렌더링 시간 순으로 정렬
   - Component chart: 개별 컴포넌트 렌더링 추이

### 6. 성능 목표 및 임계값

| 메트릭 | 목표 | 경고 | 위험 |
|--------|------|------|------|
| 평균 렌더링 시간 | < 50ms | 50-100ms | > 100ms |
| 초기 마운트 시간 | < 200ms | 200-500ms | > 500ms |
| 불필요한 재렌더링 | 0 | 1-2회 | > 3회 |
| Lighthouse 성능 점수 | > 90 | 70-90 | < 70 |
| First Contentful Paint | < 1.8s | 1.8-3s | > 3s |
| Time to Interactive | < 3.8s | 3.8-7.3s | > 7.3s |

### 7. 문제 해결 예시

#### 예시 1: Dashboard의 느린 렌더링

**측정 결과**:
```javascript
collector.getAverageDuration('Dashboard'); // 150ms ⚠️
```

**분석**:
- PieChart가 매번 새로운 데이터 객체를 받음
- 인라인으로 정의된 데이터 배열

**해결책**:
```typescript
// Before
<PieChart data={[
  { name: '탄수화물', value: 60, color: '#3B82F6' },
  // ...
]} />

// After
const pieChartData = useMemo(() => [
  { name: '탄수화물', value: 60, color: '#3B82F6' },
  // ...
], []);

<PieChart data={pieChartData} />
```

**개선 결과**:
```javascript
collector.getAverageDuration('Dashboard'); // 45ms ✅
```

#### 예시 2: Meals 페이지의 과도한 재렌더링

**측정 결과**:
```javascript
const mealsMetrics = collector.getMetricsByComponent('Meals');
console.log(`Renders: ${mealsMetrics.length}`); // 15회 (한 번 클릭에)
```

**분석**:
- 상태 업데이트가 연쇄적으로 발생
- 자식 컴포넌트가 memo 없이 매번 재렌더링

**해결책**:
```typescript
// MealCard 컴포넌트를 memo로 감싸기
export const MealCard = memo(({ meal, onEdit, onDelete }: MealCardProps) => {
  // ...
}, (prevProps, nextProps) => {
  return prevProps.meal.id === nextProps.meal.id &&
         prevProps.meal.status === nextProps.meal.status;
});
```

**개선 결과**:
```javascript
const mealsMetrics = collector.getMetricsByComponent('Meals');
console.log(`Renders: ${mealsMetrics.length}`); // 3회 ✅
```

### 8. 자동화된 성능 체크

추후 CI/CD 파이프라인에 통합할 수 있는 체크:

```javascript
// performance.test.ts
describe('Performance benchmarks', () => {
  it('Dashboard should render in under 100ms', async () => {
    const { container } = render(<Dashboard />);

    await waitFor(() => {
      const metrics = collector.getMetricsByComponent('Dashboard');
      const avg = collector.getAverageDuration('Dashboard');

      expect(avg).toBeLessThan(100);
    });
  });

  it('should not have unnecessary re-renders', async () => {
    const { rerender } = render(<Component prop="value" />);

    collector.clear();
    rerender(<Component prop="value" />); // Same props

    const metrics = collector.getMetrics();
    expect(metrics.length).toBe(0); // No re-render expected
  });
});
```

### 9. 참고 자료

- [React Profiler API 공식 문서](https://react.dev/reference/react/Profiler)
- [React DevTools Profiler 가이드](https://react.dev/learn/react-developer-tools)
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse Performance Audits](https://web.dev/performance-scoring/)

### 10. 다음 단계

1. ✅ 현재 코드베이스의 성능 측정
2. 🔄 병목 현상 식별 및 문서화 (이 단계)
3. ⏳ 최적화 적용 (Subtask 30.3)
4. ⏳ 성능 개선 검증 및 문서화 (Subtask 30.5)
