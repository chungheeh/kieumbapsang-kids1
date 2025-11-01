# E2E Testing Tool Evaluation: Playwright vs Cypress

**작성일**: 2025-01-02
**프로젝트**: Nurture (키움밥상)
**목적**: E2E 테스트 도구 선택을 위한 Playwright와 Cypress 비교 분석

## 목차

- [개요](#개요)
- [프로젝트 요구사항](#프로젝트-요구사항)
- [Playwright vs Cypress 비교](#playwright-vs-cypress-비교)
- [프로젝트 적합성 분석](#프로젝트-적합성-분석)
- [권장사항](#권장사항)

## 개요

Nurture 프로젝트에 E2E 테스트를 도입하기 위해 2025년 현재 가장 인기 있는 두 가지 도구인 **Playwright**와 **Cypress**를 평가합니다.

### 평가 버전

- **Playwright**: `@playwright/test@^1.43.0`
- **Cypress**: `cypress@^13.0.0`

## 프로젝트 요구사항

### 기술 스택

- **Frontend**: React 19.1, TypeScript 4.9
- **Build Tool**: Create React App (react-scripts 5.0)
- **State Management**: Zustand, React Query
- **Routing**: React Router v7
- **Testing**: Jest + React Testing Library + jest-axe

### 핵심 테스트 시나리오

1. **로그인 플로우**
   - Google OAuth 인증
   - 추가 정보 입력
   - 대시보드 진입

2. **식사 추가 플로우**
   - 식사 정보 입력
   - 영양 정보 확인
   - 저장 및 목록 확인

3. **Kids Mode 플로우**
   - 모드 전환
   - Kids UI 확인
   - 네비게이션 테스트
   - 기본 모드 복귀

### 요구사항 우선순위

| 요구사항 | 중요도 | 설명 |
|---------|--------|------|
| TypeScript 지원 | 필수 | 프로젝트 전체가 TypeScript 기반 |
| React 통합 | 필수 | React 19.1 호환성 |
| CI/CD 통합 | 높음 | GitHub Actions 등 CI 환경 지원 |
| 디버깅 도구 | 높음 | 개발자 경험 향상 |
| 브라우저 지원 | 중간 | Chrome 우선, Safari/Firefox 선택적 |
| 학습 곡선 | 중간 | 팀 온보딩 시간 단축 |
| 성능 | 중간 | 빠른 피드백 루프 |

## Playwright vs Cypress 비교

### 1. 언어 및 프레임워크 지원

#### Playwright ✅✅✅

- **지원 언어**: JavaScript, TypeScript, Python, C#, Java
- **TypeScript**: 일급 지원, 타입 정의 내장
- **React 통합**: 가능하지만 프레임워크 중립적

```typescript
// Playwright 예제
import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.click('text=Google로 로그인');
  await expect(page).toHaveURL(/.*dashboard/);
});
```

#### Cypress ✅✅✅

- **지원 언어**: JavaScript, TypeScript
- **TypeScript**: 공식 지원, 타입 정의 제공
- **React 통합**: React/Vue/Angular에 최적화

```typescript
// Cypress 예제
describe('Login Flow', () => {
  it('should login with Google', () => {
    cy.visit('/login');
    cy.contains('Google로 로그인').click();
    cy.url().should('include', '/dashboard');
  });
});
```

**결론**: 두 도구 모두 TypeScript 지원 우수. Cypress는 React에 더 최적화.

---

### 2. 브라우저 지원

#### Playwright ✅✅✅

- **Chromium** (Chrome, Edge)
- **Firefox**
- **WebKit** (Safari)
- **모바일 브라우저** 에뮬레이션
- **단일 API로 모든 브라우저** 지원

```typescript
// playwright.config.ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
]
```

#### Cypress ✅✅

- **Chromium** (Chrome, Edge, Electron)
- **Firefox** (베타)
- **WebKit** (실험적 지원, 제한적)

**결론**: Playwright가 크로스 브라우저 테스트에 강점. Cypress는 Chrome 중심.

---

### 3. 아키텍처 및 성능

#### Playwright

- **아키텍처**: 브라우저 외부에서 실행 (Node.js)
- **통신**: CDP (Chrome DevTools Protocol), Firefox/WebKit 프로토콜
- **병렬 실행**: 내장 병렬 테스트 지원
- **속도**: 중간 (브라우저 통신 오버헤드)

#### Cypress ✅

- **아키텍처**: 브라우저 내부에서 실행
- **통신**: 직접 DOM/네트워크 접근
- **병렬 실행**: Cypress Cloud 필요 (유료)
- **속도**: 빠름 (컴포넌트 테스트 17배 빠름)
- **실시간 리로드**: 코드 변경 시 자동 재실행

**결론**: Cypress가 개발 피드백 속도에서 우위. Playwright는 병렬 실행 우수.

---

### 4. 디버깅 및 개발자 경험

#### Playwright ✅✅

- **Trace Viewer**: 상세한 실행 추적
- **UI Mode**: 인터랙티브 테스트 실행
- **Video/Screenshot**: 자동 캡처
- **Inspector**: 단계별 디버깅
- **VSCode Extension**: 공식 확장 프로그램

```bash
# Playwright UI Mode
npx playwright test --ui

# Trace Viewer
npx playwright show-trace trace.zip
```

#### Cypress ✅✅✅

- **Time Travel Debugging**: 각 명령의 DOM 스냅샷
- **실시간 리로드**: 코드 변경 시 즉시 반영
- **Interactive Runner**: GUI 테스트 러너
- **Network Stubbing**: 네트워크 요청 모킹 내장
- **Component Testing**: 격리된 컴포넌트 테스트

```javascript
// Cypress intercept (MSW와 유사)
cy.intercept('GET', '/api/meals', { fixture: 'meals.json' });
```

**결론**: Cypress가 개발자 경험에서 우위 (실시간 리로드, Time Travel).

---

### 5. CI/CD 통합

#### Playwright ✅✅✅

- **GitHub Actions**: 공식 액션 제공
- **Docker**: 공식 이미지 제공
- **병렬 실행**: 내장 sharding
- **무료**: 모든 기능 무료

```yaml
# .github/workflows/playwright.yml
- name: Install Playwright Browsers
  run: npx playwright install --with-deps
- name: Run Playwright tests
  run: npx playwright test
```

#### Cypress ✅✅

- **GitHub Actions**: 커뮤니티 액션
- **Docker**: 공식 이미지 제공
- **병렬 실행**: Cypress Cloud 필요 (유료)
- **무료 플랜**: 월 500회 테스트 실행

**결론**: Playwright가 CI/CD에서 비용 효율적. Cypress Cloud는 유료.

---

### 6. 학습 곡선 및 문서

#### Playwright

- **학습 곡선**: 중간
- **문서**: 매우 상세, 다양한 언어
- **커뮤니티**: 빠르게 성장 중
- **Microsoft 지원**: 공식 Microsoft 프로젝트

#### Cypress ✅

- **학습 곡선**: 낮음 (직관적 API)
- **문서**: 우수, 예제 풍부
- **커뮤니티**: 매우 활발, 성숙함
- **플러그인 생태계**: 풍부

**결론**: Cypress가 초보자에게 친화적. 둘 다 문서 우수.

---

### 7. Create React App 호환성

#### Playwright ✅

- **설정**: 별도 설정 필요
- **dev server**: 수동 시작 또는 `webServer` 설정

```typescript
// playwright.config.ts
export default defineConfig({
  webServer: {
    command: 'npm start',
    port: 3000,
    reuseExistingServer: !process.env.CI,
  },
});
```

#### Cypress ✅✅

- **설정**: `cypress.config.ts` 생성
- **dev server**: `baseUrl` 설정으로 간단 연결

```typescript
// cypress.config.ts
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {},
  },
});
```

**결론**: 둘 다 호환성 우수. Cypress가 약간 더 간편.

---

### 8. 컴포넌트 테스트 지원

#### Playwright (실험적)

- **Component Testing**: 실험적 기능
- **지원 프레임워크**: React, Vue, Svelte
- **성능**: 상대적으로 느림

#### Cypress ✅✅✅

- **Component Testing**: 안정적, 프로덕션 준비 완료
- **성능**: E2E 대비 17배 빠름
- **React 통합**: React Testing Library와 유사한 API

```typescript
// Cypress Component Test
import { Button } from './Button';

it('should render button', () => {
  cy.mount(<Button>Click me</Button>);
  cy.contains('Click me').should('be.visible');
});
```

**결론**: Cypress가 컴포넌트 테스트에 강점. 기존 Jest 테스트와 보완 가능.

---

## 상세 비교표

| 기능 | Playwright | Cypress | 승자 |
|------|-----------|---------|------|
| **TypeScript 지원** | ✅ 일급 지원 | ✅ 공식 지원 | 동점 |
| **React 통합** | ✅ 가능 | ✅✅ 최적화됨 | Cypress |
| **브라우저 지원** | ✅✅✅ Chrome/Firefox/Safari | ✅✅ Chrome 중심 | Playwright |
| **성능 (E2E)** | ✅✅ 빠름 | ✅✅ 빠름 | 동점 |
| **성능 (Component)** | ✅ 느림 | ✅✅✅ 17배 빠름 | Cypress |
| **병렬 실행** | ✅✅✅ 무료 내장 | ✅ 유료 (Cloud) | Playwright |
| **디버깅 도구** | ✅✅ Trace Viewer | ✅✅✅ Time Travel | Cypress |
| **실시간 리로드** | ❌ 없음 | ✅✅✅ 있음 | Cypress |
| **CI/CD 통합** | ✅✅✅ 무료 완전 지원 | ✅✅ Cloud 유료 | Playwright |
| **학습 곡선** | ✅✅ 중간 | ✅✅✅ 낮음 | Cypress |
| **문서 품질** | ✅✅✅ 우수 | ✅✅✅ 우수 | 동점 |
| **커뮤니티** | ✅✅ 성장 중 | ✅✅✅ 성숙 | Cypress |
| **비용** | ✅✅✅ 완전 무료 | ✅✅ 무료 (일부 제한) | Playwright |
| **모바일 테스트** | ✅✅✅ 에뮬레이션 지원 | ✅ viewport만 지원 | Playwright |
| **네트워크 모킹** | ✅✅ 가능 | ✅✅✅ 내장 우수 | Cypress |
| **Component Testing** | ✅ 실험적 | ✅✅✅ 안정적 | Cypress |

## 프로젝트 적합성 분석

### Nurture 프로젝트 특성

1. **React 중심 프로젝트** ✅ Cypress 유리
2. **TypeScript 사용** ✅ 둘 다 우수
3. **OAuth 로그인** ✅ 둘 다 가능
4. **모바일 반응형 (Kids Mode)** ✅ Playwright 유리
5. **빠른 개발 피드백 필요** ✅ Cypress 유리
6. **CI/CD 비용 민감** ✅ Playwright 유리
7. **기존 Jest 테스트 존재** ✅ Cypress Component Test 보완 가능

### 시나리오별 적합성

#### 로그인 플로우 (Google OAuth)

**Playwright 접근**:
```typescript
test('Google OAuth login', async ({ page, context }) => {
  // OAuth 팝업 처리
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Google로 로그인')
  ]);

  await popup.fill('input[type="email"]', 'test@example.com');
  await popup.click('text=Next');
  // ...
});
```

**Cypress 접근**:
```typescript
cy.visit('/login');

// cy.origin으로 OAuth 처리
cy.origin('https://accounts.google.com', () => {
  cy.get('input[type="email"]').type('test@example.com');
  cy.contains('Next').click();
});
```

**결론**: OAuth 처리는 복잡하므로 실제 환경에서는 모킹 권장. 둘 다 가능.

---

#### 식사 추가 플로우

**Playwright**:
```typescript
test('add meal', async ({ page }) => {
  await page.goto('/meals');
  await page.click('text=식사 추가');
  await page.fill('[name="name"]', '아침 토스트');
  await page.fill('[name="calories"]', '350');
  await page.click('text=저장');

  await expect(page.locator('text=아침 토스트')).toBeVisible();
});
```

**Cypress**:
```typescript
cy.visit('/meals');
cy.contains('식사 추가').click();
cy.get('[name="name"]').type('아침 토스트');
cy.get('[name="calories"]').type('350');
cy.contains('저장').click();

cy.contains('아침 토스트').should('be.visible');
```

**결론**: API는 약간 다르지만 기능적으로 동일.

---

#### Kids Mode 플로우

**Playwright (모바일 에뮬레이션)**:
```typescript
test('Kids Mode on mobile', async ({ page }) => {
  // 모바일 뷰포트 에뮬레이션
  await page.setViewportSize({ width: 375, height: 667 });

  await page.goto('/home');
  await page.click('[aria-label="Kids Mode로 전환"]');

  // Kids UI 확인
  await expect(page.locator('header[role="banner"]')).toHaveCSS(
    'background',
    /gradient/
  );
});
```

**Cypress**:
```typescript
cy.viewport('iphone-6');
cy.visit('/home');
cy.get('[aria-label="Kids Mode로 전환"]').click();

// Kids UI 확인
cy.get('header[role="banner"]').should('have.class', 'bg-gradient');
```

**결론**: Playwright가 모바일 에뮬레이션에 강점.

---

## 권장사항

### 🥇 1순위 권장: **Cypress**

#### 선택 이유

1. **React 프로젝트에 최적화**
   - React 19.1과 완벽 호환
   - 컴포넌트 테스트 지원 (기존 Jest 보완)

2. **개발자 경험 우수**
   - 실시간 리로드로 빠른 피드백
   - Time Travel Debugging
   - 직관적인 API (학습 곡선 낮음)

3. **네트워크 모킹 내장**
   - 기존 MSW와 유사한 `cy.intercept()`
   - OAuth 등 외부 서비스 모킹 용이

4. **프로젝트 규모에 적합**
   - 중소 규모 React SPA에 이상적
   - 무료 플랜으로 충분 (월 500회 테스트)

#### 단점 및 완화 방안

- **크로스 브라우저 제한**
  - 완화: Chrome 우선 전략 (주 사용자층)
  - Safari 테스트는 수동 또는 BrowserStack 활용

- **병렬 실행 유료**
  - 완화: 초기에는 직렬 실행으로 충분
  - 필요 시 Cypress Cloud 도입 검토

---

### 🥈 2순위 대안: **Playwright**

#### 선택 조건

다음 조건이 중요할 경우 Playwright 고려:

1. **크로스 브라우저 테스트 필수**
   - Safari, Firefox 지원 필수

2. **CI/CD 비용 민감**
   - 병렬 실행 무료 필요
   - Cypress Cloud 비용 부담

3. **모바일 에뮬레이션 중요**
   - 다양한 모바일 기기 테스트

4. **미래 확장성**
   - 다양한 언어 지원 필요 (Python, Java 등)

---

## 다음 단계

### Phase 1: POC (2주)

1. **Cypress 설치 및 설정**
   ```bash
   npm install -D cypress@^13.0.0
   npx cypress open
   ```

2. **샘플 테스트 작성**
   - 로그인 플로우 (모킹)
   - 식사 추가 플로우
   - Kids Mode 전환

3. **팀 피드백 수집**
   - 개발자 경험
   - 테스트 작성 난이도
   - 실행 속도

### Phase 2: 본격 도입 (1개월)

1. **핵심 플로우 커버리지**
   - E2E 테스트 10개 작성
   - 컴포넌트 테스트 5개 추가

2. **CI/CD 통합**
   - GitHub Actions 설정
   - PR마다 자동 실행

3. **문서화**
   - 테스트 작성 가이드
   - 모범 사례 정리

### Phase 3: 확대 (진행 중)

1. **커버리지 확대**
   - 모든 주요 플로우 커버
   - 회귀 테스트 자동화

2. **성능 최적화**
   - 병렬 실행 도입 검토
   - 선택적 테스트 실행

---

## 참고 자료

### Cypress

- [Cypress 공식 문서](https://docs.cypress.io/)
- [Cypress React Component Testing](https://docs.cypress.io/guides/component-testing/react/overview)
- [Cypress GitHub](https://github.com/cypress-io/cypress)

### Playwright

- [Playwright 공식 문서](https://playwright.dev/)
- [Playwright React Testing](https://playwright.dev/docs/test-components)
- [Playwright GitHub](https://github.com/microsoft/playwright)

### 비교 자료

- [2025 E2E Testing Showdown](https://www.frugaltesting.com/blog/playwright-vs-cypress-the-ultimate-2025-e2e-testing-showdown)
- [LambdaTest Comparison](https://www.lambdatest.com/blog/cypress-vs-playwright/)
- [BrowserStack Guide](https://www.browserstack.com/guide/playwright-vs-cypress)

---

**작성자**: Claude (AI Assistant)
**검토 필요**: 개발 팀 리드, QA 담당자
**최종 결정**: 팀 회의 후 확정
