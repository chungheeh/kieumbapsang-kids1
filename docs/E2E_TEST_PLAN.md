# E2E 테스트 계획 (End-to-End Test Plan)

## 문서 개요

**작성일**: 2025-11-02
**프로젝트**: Nurture (키움밥상) - 아동 복지 영양 추적 플랫폼
**목적**: 핵심 사용자 플로우에 대한 E2E 테스트 시나리오 및 구현 계획 수립

---

## 1. 핵심 사용자 플로우 (Core User Flows)

### 플로우 1: 사용자 인증 및 온보딩 (Authentication & Onboarding)

#### 시나리오 1.1: Google OAuth 로그인 성공

**목적**: 신규 사용자가 Google 계정으로 로그인하고 초기 정보를 입력하여 대시보드에 접근

**전제조건**:
- 사용자가 Google 계정을 보유
- 로그아웃 상태

**테스트 단계**:
1. `/` (Start 페이지)에 접속
2. "시작하기" 버튼 클릭 → `/login` 이동
3. "Google로 로그인" 버튼 클릭
4. Google OAuth 팝업에서 계정 선택 및 권한 승인
5. `/additional-info` 페이지로 리디렉션
6. 추가 정보 입력:
   - 이름 (필수)
   - 생년월일 (필수)
   - 신장 (cm)
   - 체중 (kg)
   - 주소
7. "저장" 버튼 클릭
8. `/home` (Dashboard) 페이지로 이동

**예상 결과**:
- ✅ Google OAuth 인증 성공
- ✅ UserContext에 사용자 정보 저장됨
- ✅ localStorage에 인증 토큰 저장됨
- ✅ Dashboard에서 사용자 이름 표시됨
- ✅ Bottom navigation bar 정상 렌더링

**Acceptance Criteria**:
```gherkin
Given 사용자가 로그아웃 상태이고
When Start 페이지에서 "시작하기"를 클릭하고
And Google 계정으로 인증하고
And 추가 정보를 모두 입력하고 "저장"을 클릭하면
Then Dashboard 페이지가 표시되어야 하고
And 사용자 이름이 헤더에 표시되어야 한다
```

**테스트 데이터**:
```json
{
  "name": "테스트 사용자",
  "birthDate": "2010-01-15",
  "height": 145,
  "weight": 38,
  "address": "서울특별시 강남구"
}
```

**Edge Cases**:
- ❌ Google OAuth 취소: 사용자가 OAuth 팝업에서 취소 → `/login`으로 복귀
- ❌ 필수 정보 미입력: "저장" 버튼 비활성화
- ❌ 잘못된 데이터 형식: 유효성 검증 에러 메시지 표시
- ⚠️ 네트워크 오류: 로딩 스피너 및 재시도 옵션 제공

---

#### 시나리오 1.2: 기존 사용자 재로그인

**목적**: 이미 회원가입한 사용자가 재로그인하여 바로 대시보드에 접근

**전제조건**:
- 사용자가 이전에 회원가입 완료
- 로그아웃 상태

**테스트 단계**:
1. `/login` 페이지 접속
2. "Google로 로그인" 버튼 클릭
3. Google OAuth 인증 완료
4. `/home` 페이지로 직접 이동 (추가 정보 입력 스킵)

**예상 결과**:
- ✅ `/additional-info` 페이지를 거치지 않고 바로 Dashboard 이동
- ✅ 이전에 저장된 사용자 정보 (신장, 체중 등) 자동 로드
- ✅ 최근 식사 기록 표시

**Acceptance Criteria**:
```gherkin
Given 사용자가 이전에 회원가입을 완료했고
When Google로 재로그인하면
Then Additional Info 페이지를 거치지 않고
And 바로 Dashboard가 표시되어야 한다
```

---

### 플로우 2: 식사 기록 및 영양 분석 (Meal Tracking & Nutrition Analysis)

#### 시나리오 2.1: 식사 기록 추가

**목적**: 사용자가 새로운 식사를 기록하고 영양 정보가 자동 분석됨

**전제조건**:
- 사용자가 로그인된 상태
- Dashboard 또는 Meals 페이지에 위치

**테스트 단계**:
1. Bottom navigation bar에서 "+" (FAB) 버튼 클릭
2. 식사 추가 모달/페이지 열림
3. 식사 정보 입력:
   - 식사 유형 (아침/점심/저녁/간식)
   - 날짜 및 시간
   - 음식 항목 추가 (검색 또는 직접 입력)
   - 분량 입력
4. "저장" 버튼 클릭
5. `/meals` 페이지에서 새로운 식사 기록 확인

**예상 결과**:
- ✅ 식사 기록이 목록에 표시됨
- ✅ 자동 영양 분석 완료 (칼로리, 단백질, 탄수화물, 지방)
- ✅ `/stats` (영양 분석) 페이지에 데이터 반영
- ✅ 성공 토스트 메시지 표시

**Acceptance Criteria**:
```gherkin
Given 사용자가 로그인 상태이고
When FAB 버튼을 클릭하여 식사 추가 모달을 열고
And 식사 정보를 입력하고 "저장"을 클릭하면
Then 식사 목록에 새 기록이 추가되어야 하고
And 영양 분석 페이지에 데이터가 반영되어야 한다
```

**테스트 데이터**:
```json
{
  "mealType": "점심",
  "date": "2025-11-02",
  "time": "12:30",
  "foods": [
    {
      "name": "현미밥",
      "amount": 210,
      "unit": "g"
    },
    {
      "name": "닭가슴살 샐러드",
      "amount": 150,
      "unit": "g"
    }
  ]
}
```

**Edge Cases**:
- ❌ 빈 음식 항목: 유효성 검증 에러
- ❌ 음수 분량: 에러 메시지 표시
- ⚠️ 영양 DB에 없는 음식: 수동 입력 옵션 제공
- ⚠️ 중복 날짜/시간: 확인 모달 표시

---

#### 시나리오 2.2: 영양 분석 페이지 조회

**목적**: 사용자가 일일/주간/월간 영양 섭취 데이터를 시각화하여 확인

**전제조건**:
- 사용자가 로그인된 상태
- 최소 1개 이상의 식사 기록 존재

**테스트 단계**:
1. Bottom navigation bar에서 "영양 분석" 탭 클릭
2. `/stats` 페이지 진입
3. 기간 선택 (일간/주간/월간)
4. 차트 및 통계 확인:
   - 칼로리 트렌드 그래프
   - 영양소 균형 파이 차트
   - 권장 섭취량 대비 비율
5. 특정 날짜 클릭 → 해당 날짜 식사 기록 상세 보기

**예상 결과**:
- ✅ Chart.js 그래프 정상 렌더링
- ✅ 실시간 데이터 반영
- ✅ 영양소 부족/과잉 알림 표시
- ✅ 날짜별 드릴다운 기능 동작

**Acceptance Criteria**:
```gherkin
Given 사용자에게 식사 기록이 있고
When 영양 분석 페이지를 방문하면
Then 기간별 영양 데이터 차트가 표시되어야 하고
And 권장 섭취량 대비 비율이 계산되어야 한다
```

**Edge Cases**:
- 📊 데이터 없음: "아직 식사 기록이 없습니다" 빈 상태 UI
- 📊 과거 데이터: 1년 이상 오래된 데이터는 아카이브 처리
- ⚠️ 차트 렌더링 실패: 폴백 테이블 뷰 제공

---

### 플로우 3: Kids Mode 전환 및 네비게이션 (Kids Mode Toggle & Navigation)

#### 시나리오 3.1: Kids Mode 활성화 및 UI 변경

**목적**: 부모가 Kids Mode를 활성화하여 아동 친화적 UI로 전환

**전제조건**:
- 사용자가 로그인된 상태
- 기본 모드 (부모 모드) 활성화

**테스트 단계**:
1. Dashboard 헤더에서 Kids Mode 토글 버튼 클릭
2. ChildHeader 및 ChildBottomNav 컴포넌트로 전환
3. UI 변경 확인:
   - 큰 아이콘 및 버튼
   - 밝은 색상 테마 (Emerald green)
   - 간소화된 네비게이션 (홈/성장기록/가맹점/내정보)
4. `/home`, `/growth`, `/stores`, `/mypage` 페이지 탐색
5. 헤더에서 "기본 모드로 변경" 버튼 클릭
6. 원래 UI로 복귀 확인

**예상 결과**:
- ✅ ChildHeader 렌더링 (아바타, 모드 토글 버튼)
- ✅ ChildBottomNav 4개 탭 정상 동작
- ✅ active 탭에 `aria-current="page"` 속성 적용
- ✅ 모드 전환 시 localStorage에 상태 저장
- ✅ 페이지 새로고침 후에도 모드 유지

**Acceptance Criteria**:
```gherkin
Given 사용자가 기본 모드에 있고
When Kids Mode 토글 버튼을 클릭하면
Then Kids Mode 전용 UI가 표시되어야 하고
And 4개의 메인 네비게이션 탭이 동작해야 하고
And 다시 기본 모드로 전환할 수 있어야 한다
```

**Edge Cases**:
- ⚠️ 모드 전환 중 네트워크 오류: 이전 모드 유지
- ⚠️ localStorage 비활성화: 세션 기반으로 폴백
- 🎨 작은 화면 (모바일): 버튼 크기 자동 조정

---

#### 시나리오 3.2: Kids Mode에서 성장 기록 조회

**목적**: 아동이 자신의 키/체중 성장 그래프를 확인

**전제조건**:
- Kids Mode 활성화
- 최소 2개 이상의 성장 기록 존재

**테스트 단계**:
1. ChildBottomNav에서 "성장기록" 탭 클릭
2. `/growth` 페이지 진입
3. 성장 그래프 확인:
   - 신장 추이 그래프
   - 체중 추이 그래프
   - 백분위수 (Percentile) 표시
4. "기록 추가" 버튼 클릭 → 새로운 측정값 입력
5. 그래프에 실시간 반영 확인

**예상 결과**:
- ✅ Recharts 그래프 정상 렌더링
- ✅ 백분위수 계산 정확도
- ✅ 아동 친화적 색상 및 아이콘
- ✅ 터치 제스처 지원 (모바일)

**Acceptance Criteria**:
```gherkin
Given 아동이 Kids Mode에서 성장 기록을 보유하고
When 성장기록 탭을 클릭하면
Then 시각화된 성장 그래프가 표시되어야 하고
And 새로운 기록을 추가할 수 있어야 한다
```

**테스트 데이터**:
```json
{
  "records": [
    { "date": "2025-01-01", "height": 142, "weight": 36 },
    { "date": "2025-06-01", "height": 145, "weight": 38 },
    { "date": "2025-11-01", "height": 148, "weight": 40 }
  ]
}
```

**Edge Cases**:
- 📊 단일 데이터 포인트: 그래프 대신 단일 값 표시
- 🎨 비정상적인 값: 유효성 검증 및 경고 메시지
- ⚠️ 백분위수 계산 실패: 기본 차트만 표시

---

### 플로우 4: 가맹점 찾기 (Store Locator)

#### 시나리오 4.1: Kakao Map으로 주변 가맹점 검색

**목적**: 사용자가 현재 위치 기반으로 키움카드 가맹점을 지도에서 확인

**전제조건**:
- 사용자가 로그인된 상태
- 위치 권한 허용
- Kakao Maps SDK 로드 완료

**테스트 단계**:
1. Bottom navigation bar에서 "가맹점" 탭 클릭 (Kids Mode)
2. `/stores` 페이지 진입
3. 위치 권한 요청 승인
4. 현재 위치 기반 지도 표시
5. 주변 가맹점 마커 표시
6. 마커 클릭 → 가맹점 정보 카드 표시 (이름, 주소, 전화번호, 거리)
7. "길찾기" 버튼 클릭 → Kakao 내비게이션 앱 실행

**예상 결과**:
- ✅ Kakao Map 정상 렌더링
- ✅ 현재 위치 마커 표시
- ✅ 가맹점 마커 클러스터링 (밀집 지역)
- ✅ 정보 카드 애니메이션 (Framer Motion)
- ✅ 외부 내비게이션 앱 연동

**Acceptance Criteria**:
```gherkin
Given 사용자가 위치 권한을 허용했고
When 가맹점 페이지를 방문하면
Then 현재 위치 중심의 지도가 표시되어야 하고
And 주변 가맹점 마커가 표시되어야 하고
And 마커 클릭 시 상세 정보가 표시되어야 한다
```

**Edge Cases**:
- ❌ 위치 권한 거부: 서울 시청 기본 위치로 폴백
- ❌ Kakao Maps SDK 로드 실패: 에러 메시지 및 재시도 버튼
- ⚠️ 가맹점 데이터 없음: "주변에 가맹점이 없습니다" 메시지
- 📱 오프라인 모드: 캐시된 가맹점 데이터 사용

---

## 2. 테스트 우선순위 (Priority Matrix)

| 플로우 | 중요도 | 빈도 | 복잡도 | 우선순위 |
|-------|--------|------|--------|----------|
| 로그인 (1.1) | 🔴 매우 높음 | 매일 | 중간 | **P0** |
| 재로그인 (1.2) | 🟡 높음 | 주간 | 낮음 | **P1** |
| 식사 추가 (2.1) | 🔴 매우 높음 | 매일 | 중간 | **P0** |
| 영양 분석 (2.2) | 🟡 높음 | 주간 | 높음 | **P1** |
| Kids Mode 전환 (3.1) | 🟡 높음 | 매일 | 낮음 | **P1** |
| 성장 기록 (3.2) | 🟢 중간 | 월간 | 중간 | **P2** |
| 가맹점 찾기 (4.1) | 🟢 중간 | 월간 | 높음 | **P2** |

**P0 (Critical)**: 서비스 핵심 기능, 실패 시 사용 불가
**P1 (High)**: 주요 기능, 실패 시 사용자 경험 크게 저하
**P2 (Medium)**: 부가 기능, 실패 시 일부 제약

---

## 3. 테스트 환경 설정 (Test Environment)

### 3.1 브라우저 지원 범위

| 브라우저 | 버전 | 우선순위 | 비고 |
|---------|------|----------|------|
| Chrome | 최신 | **P0** | 주 타겟 브라우저 |
| Safari | 최신 | **P1** | iOS 사용자 대응 |
| Firefox | 최신 | **P2** | 크로스 브라우저 검증 |
| Edge | 최신 | **P2** | Windows 사용자 |

### 3.2 디바이스 & 뷰포트

| 디바이스 유형 | 뷰포트 크기 | 테스트 필수 여부 |
|--------------|-------------|-----------------|
| iPhone 12/13 | 390x844 | ✅ 필수 |
| Galaxy S21 | 360x800 | ✅ 필수 |
| iPad | 768x1024 | ✅ 필수 |
| Desktop | 1920x1080 | ✅ 필수 |

### 3.3 테스트 데이터 요구사항

#### 사용자 계정
```json
{
  "testUser": {
    "email": "test@example.com",
    "googleId": "mock-google-id-12345",
    "name": "테스트 사용자",
    "birthDate": "2010-05-20",
    "height": 145,
    "weight": 38,
    "address": "서울특별시 강남구"
  }
}
```

#### 식사 기록 샘플
```json
{
  "meals": [
    {
      "id": "meal-001",
      "userId": "user-001",
      "type": "점심",
      "date": "2025-11-02T12:30:00Z",
      "foods": [
        {
          "name": "현미밥",
          "amount": 210,
          "unit": "g",
          "calories": 330,
          "protein": 7,
          "carbs": 70,
          "fat": 2
        }
      ]
    }
  ]
}
```

#### 가맹점 데이터
```json
{
  "stores": [
    {
      "id": "store-001",
      "name": "맘스터치 강남점",
      "address": "서울특별시 강남구 역삼동 123-45",
      "phone": "02-1234-5678",
      "lat": 37.4979,
      "lng": 127.0276
    }
  ]
}
```

---

## 4. Mock 전략 (Mocking Strategy)

### 4.1 Google OAuth Mock

**Cypress 예제**:
```javascript
// cypress/support/commands.js
Cypress.Commands.add('loginWithGoogle', (user = defaultUser) => {
  cy.intercept('POST', '**/auth/google/callback', {
    statusCode: 200,
    body: {
      token: 'mock-jwt-token',
      user: user
    }
  }).as('googleAuth');

  cy.visit('/login');
  cy.get('[data-testid="google-login-btn"]').click();
  cy.wait('@googleAuth');
});
```

**Playwright 예제**:
```typescript
// tests/helpers/auth.ts
export async function mockGoogleAuth(page: Page, user: User) {
  await page.route('**/auth/google/callback', (route) => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        token: 'mock-jwt-token',
        user
      })
    });
  });
}
```

### 4.2 Kakao Maps API Mock

**Cypress 예제**:
```javascript
cy.window().then((win) => {
  win.kakao = {
    maps: {
      Map: class MockMap {
        constructor() {}
        setCenter() {}
      },
      LatLng: class MockLatLng {
        constructor(lat, lng) {
          this.lat = lat;
          this.lng = lng;
        }
      },
      Marker: class MockMarker {
        constructor() {}
        setMap() {}
      }
    }
  };
});
```

### 4.3 영양 분석 API Mock

**MSW (기존 설정 활용)**:
```typescript
// src/mocks/handlers.ts
export const handlers = [
  rest.post('/api/v1/meals/analyze', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        calories: 850,
        protein: 35,
        carbs: 120,
        fat: 22,
        vitamins: { ... }
      })
    );
  })
];
```

---

## 5. CI/CD 통합 계획

### 5.1 GitHub Actions Workflow

```yaml
name: E2E Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  cypress-run:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chrome, firefox]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build app
        run: npm run build

      - name: Run Cypress tests
        uses: cypress-io/github-action@v5
        with:
          browser: ${{ matrix.browser }}
          start: npm start
          wait-on: 'http://localhost:3000'
          config-file: cypress.config.ts

      - name: Upload screenshots
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: cypress-screenshots
          path: cypress/screenshots
```

### 5.2 테스트 실행 빈도

- **Pull Request**: 전체 E2E 테스트 실행 (병렬 처리)
- **Merge to main**: 전체 E2E + Smoke Tests
- **Nightly Build**: 전체 테스트 + 크로스 브라우저 매트릭스

---

## 6. 성능 목표 (Performance Targets)

| 메트릭 | 목표 | 허용 한계 |
|--------|------|----------|
| 전체 테스트 실행 시간 | < 10분 | < 15분 |
| 개별 테스트 실행 시간 | < 30초 | < 60초 |
| 플레이크 비율 (Flakiness) | < 1% | < 5% |
| 테스트 커버리지 (플로우) | > 95% | > 80% |

---

## 7. 에러 처리 및 재시도 전략

### 7.1 자동 재시도 설정

**Cypress**:
```javascript
// cypress.config.ts
export default defineConfig({
  e2e: {
    retries: {
      runMode: 2,    // CI에서 2번 재시도
      openMode: 0    // 로컬에서는 재시도 없음
    }
  }
});
```

**Playwright**:
```typescript
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0
});
```

### 7.2 스크린샷 및 비디오 캡처

- **실패 시**: 자동 스크린샷 + 비디오 녹화
- **성공 시**: 비디오 저장 안 함 (스토리지 절약)
- **저장 위치**: `cypress/screenshots`, `test-results/`

---

## 8. 접근성 테스트 통합 (Accessibility Testing in E2E)

### 8.1 axe-core 플러그인 사용

**Cypress + axe**:
```javascript
// cypress/support/commands.js
import 'cypress-axe';

Cypress.Commands.add('checkA11y', () => {
  cy.injectAxe();
  cy.checkA11y(null, {
    runOnly: ['wcag2a', 'wcag2aa']
  });
});

// 사용 예제
it('should have no accessibility violations', () => {
  cy.visit('/home');
  cy.checkA11y();
});
```

**Playwright + axe**:
```typescript
import AxeBuilder from '@axe-core/playwright';

test('should not have accessibility violations', async ({ page }) => {
  await page.goto('http://localhost:3000/home');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});
```

---

## 9. 다음 단계 (Next Steps)

### Phase 1: POC (Proof of Concept) - Week 1-2
- [ ] Cypress 설치 및 기본 설정
- [ ] 시나리오 1.1 (로그인) 구현
- [ ] 시나리오 2.1 (식사 추가) 구현
- [ ] CI/CD 파이프라인 초기 설정

### Phase 2: 핵심 플로우 확장 - Week 3-4
- [ ] Kids Mode 테스트 (시나리오 3.1, 3.2)
- [ ] 영양 분석 테스트 (시나리오 2.2)
- [ ] 크로스 브라우저 테스트 활성화

### Phase 3: 최적화 및 유지보수 - Week 5+
- [ ] Kakao Maps Mock 완성 (시나리오 4.1)
- [ ] 플레이크 테스트 식별 및 수정
- [ ] 성능 최적화 (병렬 실행)
- [ ] 팀 교육 및 문서화

---

## 10. 참고 자료 (References)

- [E2E 테스트 도구 비교 분석](./E2E_TESTING_EVALUATION.md)
- [접근성 테스트 가이드](../TESTING.md#접근성-테스트)
- [Cypress 공식 문서](https://docs.cypress.io/)
- [Playwright 공식 문서](https://playwright.dev/)
- [Testing Library 베스트 프랙티스](https://testing-library.com/docs/guiding-principles/)

---

**문서 작성자**: Claude Code (AI Assistant)
**최종 업데이트**: 2025-11-02
