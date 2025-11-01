# Performance Guidelines (성능 가이드)

이 문서는 Nurture (키움밥상) 프로젝트의 성능 측정 및 최적화 가이드입니다.

## 목차

- [성능 목표](#성능-목표)
- [React Profiler 사용](#react-profiler-사용)
- [Bundle 분석](#bundle-분석)
- [성능 최적화 기법](#성능-최적화-기법)
- [성능 모니터링](#성능-모니터링)
- [베스트 프랙티스](#베스트-프랙티스)

## 성능 목표

### 주요 지표 (Core Web Vitals)

- **LCP (Largest Contentful Paint)**: < 2.5초
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **Lighthouse Score**: > 90

### 렌더링 성능

- **First Contentful Paint**: < 1.5초
- **Time to Interactive**: < 3.5초
- **Component Render Time**: < 50ms (이상적), < 100ms (허용)

### 번들 크기

- **Initial Bundle**: < 200KB (gzipped)
- **Total Bundle**: < 500KB (gzipped)
- **Per-route Bundle**: < 50KB (gzipped)

## React Profiler 사용

### 개발 환경에서 성능 측정

프로젝트는 주요 페이지 컴포넌트에 React Profiler가 통합되어 있습니다:
- Dashboard
- NutritionAnalysis
- Meals

#### 콘솔에서 성능 데이터 확인

개발 서버를 실행하면 자동으로 성능 로깅이 시작됩니다:

```bash
npm start
```

브라우저 콘솔에서 렌더링 성능을 확인할 수 있습니다:

```
✅ Fast render in "Dashboard": { phase: "mount", duration: "45.20ms" }
🟡 Moderate render in "NutritionAnalysis": { phase: "update", duration: "78.50ms" }
⚠️ Slow render detected in "Meals": { phase: "update", duration: "125.30ms" }
```

#### 성능 수집기 API

브라우저 콘솔에서 `window.__PERFORMANCE_COLLECTOR__`를 사용하여 성능 데이터를 조회할 수 있습니다:

```javascript
// 모든 성능 메트릭 조회
window.__PERFORMANCE_COLLECTOR__.getMetrics();

// 특정 컴포넌트의 메트릭만 조회
window.__PERFORMANCE_COLLECTOR__.getMetricsByComponent('Dashboard');

// 평균 렌더링 시간 계산
window.__PERFORMANCE_COLLECTOR__.getAverageDuration('Dashboard');
// 예: 42.5 (ms)

// 가장 느린 렌더링 찾기
window.__PERFORMANCE_COLLECTOR__.getSlowestRender('Dashboard');
// 예: { id: "Dashboard", phase: "update", actualDuration: 125.3, ... }

// 성능 리포트 생성
console.log(window.__PERFORMANCE_COLLECTOR__.generateReport());
```

**예제 리포트:**

```
=== Performance Report ===

Component: Dashboard
  Total Renders: 15
  Mounts: 1, Updates: 14
  Average Duration: 42.50ms
  Slowest Render: 89.30ms (update)

Component: NutritionAnalysis
  Total Renders: 8
  Mounts: 1, Updates: 7
  Average Duration: 55.20ms
  Slowest Render: 102.50ms (update)

Component: Meals
  Total Renders: 12
  Mounts: 1, Updates: 11
  Average Duration: 38.70ms
  Slowest Render: 78.10ms (update)
```

#### 상세 디버깅 모드

`.env` 파일에서 상세 로깅을 활성화할 수 있습니다:

```env
REACT_APP_DEBUG=true
```

이 설정을 활성화하면 각 렌더링마다 상세한 테이블 형식의 로그가 출력됩니다.

### React DevTools Profiler 사용

Chrome/Firefox React DevTools 확장 프로그램을 사용하여 시각적으로 프로파일링할 수 있습니다:

1. React DevTools 설치
2. **Profiler** 탭 열기
3. **Record** 버튼 클릭
4. 앱 사용
5. **Stop** 버튼 클릭
6. Flamegraph 또는 Ranked 뷰에서 성능 분석

**주요 확인 사항:**
- Commit별 렌더링 시간
- 불필요한 re-render
- Expensive 컴포넌트 식별

## Bundle 분석

### 번들 크기 분석 실행

```bash
# 프로젝트 빌드 및 번들 분석
npm run build:analyze

# 또는 개별적으로
npm run build
npm run analyze
```

이 명령은 `source-map-explorer`를 사용하여 번들 구성을 시각화합니다.

### 분석 결과 해석

브라우저가 자동으로 열리며 다음과 같은 정보를 확인할 수 있습니다:

- **각 패키지의 크기**: 어떤 라이브러리가 번들 크기를 차지하는지
- **상대적 크기**: 전체 번들에서 각 파일이 차지하는 비율
- **Tree Map**: 시각적으로 크기를 비교

#### 확인해야 할 항목

1. **큰 의존성 패키지**
   - Framer Motion
   - Recharts
   - React Query
   - React Router

2. **중복 코드**
   - 여러 번들에 포함된 동일한 라이브러리

3. **사용하지 않는 코드**
   - Tree-shaking되지 않은 라이브러리

### 번들 크기 최적화 전략

#### 1. Code Splitting

React.lazy와 Suspense를 사용하여 라우트 단위로 코드 분할:

```typescript
import React, { lazy, Suspense } from 'react';

// ❌ 나쁜 예: 모든 페이지를 한 번에 import
import { Dashboard } from './pages/Dashboard';
import { Meals } from './pages/Meals';

// ✅ 좋은 예: Lazy loading
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Meals = lazy(() => import('./pages/Meals'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/meals" element={<Meals />} />
      </Routes>
    </Suspense>
  );
}
```

#### 2. Tree Shaking

Named import를 사용하여 필요한 것만 가져오기:

```typescript
// ❌ 나쁜 예: 전체 라이브러리 import
import * as icons from 'react-icons';

// ✅ 좋은 예: 필요한 것만 import
import { FiUser, FiSettings } from 'react-icons/fi';
```

#### 3. 의존성 최적화

가벼운 대안 라이브러리 고려:

```typescript
// ❌ 무거운 라이브러리
import moment from 'moment'; // ~300KB

// ✅ 가벼운 대안
import { format } from 'date-fns'; // ~13KB (필요한 함수만)
```

#### 4. 동적 Import

필요할 때만 라이브러리 로드:

```typescript
// Heavy 라이브러리를 필요할 때만 로드
async function exportToCSV(data: any[]) {
  const Papa = await import('papaparse');
  return Papa.unparse(data);
}
```

## 성능 최적화 기법

### 1. React.memo

불필요한 re-render 방지:

```typescript
import React, { memo } from 'react';

// ❌ 나쁜 예: props가 변경되지 않아도 매번 re-render
export const MealCard = ({ meal }: MealCardProps) => {
  return <div>{meal.name}</div>;
};

// ✅ 좋은 예: props가 변경될 때만 re-render
export const MealCard = memo(({ meal }: MealCardProps) => {
  return <div>{meal.name}</div>;
});
```

### 2. useMemo

Expensive 계산 결과 메모이제이션:

```typescript
import { useMemo } from 'react';

function NutritionAnalysis({ meals }: Props) {
  // ❌ 나쁜 예: 매 렌더링마다 계산
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);

  // ✅ 좋은 예: meals가 변경될 때만 계산
  const totalCalories = useMemo(() => {
    return meals.reduce((sum, meal) => sum + meal.calories, 0);
  }, [meals]);

  return <div>{totalCalories} kcal</div>;
}
```

### 3. useCallback

함수 참조 유지:

```typescript
import { useCallback } from 'react';

function MealsList({ meals }: Props) {
  // ❌ 나쁜 예: 매 렌더링마다 새 함수 생성
  const handleDelete = (id: string) => {
    deleteMeal(id);
  };

  // ✅ 좋은 예: 함수 참조 유지
  const handleDelete = useCallback((id: string) => {
    deleteMeal(id);
  }, []);

  return (
    <>
      {meals.map(meal => (
        <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
      ))}
    </>
  );
}
```

### 4. 가상화 (Virtualization)

긴 리스트의 경우 `react-window` 또는 `react-virtual` 사용:

```typescript
import { FixedSizeList } from 'react-window';

function MealsList({ meals }: Props) {
  return (
    <FixedSizeList
      height={600}
      itemCount={meals.length}
      itemSize={80}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <MealCard meal={meals[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}
```

### 5. 이미지 최적화

```typescript
// Lazy loading
<img src="image.jpg" loading="lazy" alt="description" />

// 반응형 이미지
<img
  srcSet="
    image-small.jpg 480w,
    image-medium.jpg 768w,
    image-large.jpg 1200w
  "
  sizes="(max-width: 480px) 480px, (max-width: 768px) 768px, 1200px"
  src="image-medium.jpg"
  alt="description"
/>

// WebP 형식 사용
<picture>
  <source srcSet="image.webp" type="image/webp" />
  <img src="image.jpg" alt="description" />
</picture>
```

### 6. Debouncing & Throttling

빈번한 이벤트 처리 최적화:

```typescript
import { useMemo, useCallback } from 'react';
import { debounce } from 'es-toolkit';

function SearchInput() {
  // Debounce: 마지막 호출 후 일정 시간이 지나면 실행
  const debouncedSearch = useMemo(
    () => debounce((query: string) => {
      searchAPI(query);
    }, 300),
    []
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  }, [debouncedSearch]);

  return <input onChange={handleChange} />;
}
```

## 성능 모니터링

### 1. Web Vitals 측정

`web-vitals` 라이브러리를 사용하여 Core Web Vitals 측정:

```typescript
// src/reportWebVitals.ts (이미 설정됨)
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

export function reportWebVitals(onPerfEntry?: (metric: any) => void) {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    getCLS(onPerfEntry);
    getFID(onPerfEntry);
    getFCP(onPerfEntry);
    getLCP(onPerfEntry);
    getTTFB(onPerfEntry);
  }
}

// src/index.tsx
import reportWebVitals from './reportWebVitals';

reportWebVitals(console.log);
```

### 2. Performance API 사용

브라우저 Performance API로 상세 측정:

```typescript
// Navigation Timing
const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
console.log('DNS Lookup:', navigationTiming.domainLookupEnd - navigationTiming.domainLookupStart);
console.log('TCP Connection:', navigationTiming.connectEnd - navigationTiming.connectStart);
console.log('DOM Interactive:', navigationTiming.domInteractive);
console.log('DOM Complete:', navigationTiming.domComplete);

// Resource Timing
const resources = performance.getEntriesByType('resource');
const largestResources = resources
  .sort((a, b) => b.transferSize - a.transferSize)
  .slice(0, 10);
console.table(largestResources);
```

### 3. Lighthouse CI

CI/CD 파이프라인에 Lighthouse 통합:

```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            http://localhost:3000
            http://localhost:3000/meals
            http://localhost:3000/stats
          uploadArtifacts: true
```

## 베스트 프랙티스

### ✅ DO

1. **컴포넌트 최적화**
   - React.memo로 불필요한 re-render 방지
   - useMemo로 expensive 계산 메모이제이션
   - useCallback로 함수 참조 유지

2. **번들 최적화**
   - Code splitting (React.lazy)
   - Tree shaking (named imports)
   - 동적 import로 필요할 때만 로드

3. **이미지 최적화**
   - Lazy loading
   - WebP 형식 사용
   - 반응형 이미지

4. **정기적인 성능 측정**
   - React Profiler로 렌더링 성능 측정
   - Bundle analyzer로 번들 크기 확인
   - Lighthouse로 전체 성능 평가

### ❌ DON'T

1. **인라인 함수/객체 남발**
   ```typescript
   // ❌ 매 렌더링마다 새 함수 생성
   <Button onClick={() => handleClick(id)} />

   // ✅ useCallback 사용
   const handleButtonClick = useCallback(() => handleClick(id), [id]);
   <Button onClick={handleButtonClick} />
   ```

2. **Context 과도한 사용**
   ```typescript
   // ❌ 모든 상태를 하나의 Context에
   <AppContext.Provider value={{ user, theme, settings, data, ... }}>

   // ✅ 용도별로 Context 분리
   <UserContext.Provider value={user}>
     <ThemeContext.Provider value={theme}>
       <SettingsContext.Provider value={settings}>
   ```

3. **거대한 번들**
   - 모든 라이브러리를 한 번에 import하지 마세요
   - 사용하지 않는 의존성은 제거하세요
   - Code splitting을 활용하세요

4. **최적화 조기 적용**
   - 측정하지 않고 추측으로 최적화하지 마세요
   - 실제 병목 현상을 먼저 파악하세요
   - 불필요한 최적화는 코드를 복잡하게 만듭니다

## 성능 체크리스트

개발 완료 전에 다음 항목을 확인하세요:

- [ ] React Profiler로 주요 페이지 렌더링 성능 측정 (< 100ms)
- [ ] Bundle analyzer로 번들 크기 확인 (< 200KB gzipped)
- [ ] Lighthouse 점수 90 이상
- [ ] Core Web Vitals 기준 통과
- [ ] 불필요한 re-render 제거 (React DevTools Profiler)
- [ ] Code splitting 적용 (주요 라우트)
- [ ] 이미지 최적화 (lazy loading, WebP)
- [ ] 긴 리스트 가상화 (필요한 경우)
- [ ] Debounce/Throttle 적용 (검색, 스크롤 등)
- [ ] 의존성 패키지 최적화

## 참고 자료

### 공식 문서

- [React Profiler API](https://react.dev/reference/react/Profiler)
- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [React Performance Optimization](https://react.dev/learn/render-and-commit#optimizing-performance)

### 도구

- [React DevTools Profiler](https://react.dev/learn/react-developer-tools)
- [source-map-explorer](https://github.com/danvk/source-map-explorer)
- [webpack-bundle-analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

### 추천 글

- [Optimizing Performance - React Docs](https://react.dev/learn/render-and-commit#optimizing-performance)
- [React Performance Optimization - Kent C. Dodds](https://kentcdodds.com/blog/usememo-and-usecallback)
- [Web Performance Best Practices](https://web.dev/fast/)

---

**성능은 기능입니다!** 사용자 경험을 향상시키기 위해 지속적으로 성능을 측정하고 최적화하세요. 🚀
