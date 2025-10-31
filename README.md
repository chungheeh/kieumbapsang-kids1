# Nurture - 아동복지서비스 플랫폼

아동의 건강한 성장을 위한 영양 관리 및 건강 상태 추적 서비스입니다.

## 주요 기능

- 카드 결제 데이터를 통한 자동 영양소 분석
- 연령별 권장 섭취 기준 대비 영양소 불균형 탐지
- BMI 및 성장 퍼센타일을 통한 건강 상태 추적
- 맞춤형 영양 개선 가이드 및 알림 서비스

## 기술 스택

- **Frontend**: React 19, TypeScript 4.9
- **상태 관리**: Zustand 5.0, React Query 5.87
- **스타일링**: Tailwind CSS 3.3
- **차트**: Chart.js 4.5, Recharts 3.2
- **인증**: Google OAuth (`@react-oauth/google`)
- **폼 관리**: React Hook Form 7.62 + Zod 4.1
- **애니메이션**: Framer Motion 12.23
- **테스팅**: Jest 29, React Testing Library 16, MSW 2.2
- **개발 도구**: Create React App, TypeScript

## 시작하기

### 필수 요구사항

- Node.js 14.0.0 이상
- npm 6.0.0 이상

### 설치 방법

1. 저장소를 클론합니다:
```bash
git clone https://github.com/[username]/nurture.git
cd nurture
```

2. 의존성을 설치합니다:
```bash
npm install
```

3. 개발 서버를 실행합니다:
```bash
npm start
```

이제 http://localhost:3000 에서 애플리케이션을 확인할 수 있습니다.

## 사용 가능한 스크립트

### 개발

- `npm start` 또는 `npm run dev`: 개발 모드로 앱을 실행합니다 (http://localhost:3000)
- `npm run build`: 프로덕션용 빌드를 생성합니다

### 테스트

- `npm test`: Watch 모드로 테스트를 실행합니다
- `npm run test:ci`: CI 환경에서 테스트를 실행합니다 (커버리지 포함)
- `npm run test:coverage`: 커버리지 리포트를 생성합니다

### 코드 품질

- `npm run lint`: ESLint로 코드를 검사합니다
- `npm run lint:fix`: ESLint로 자동 수정 가능한 문제를 수정합니다
- `npm run type-check`: TypeScript 타입 검사를 실행합니다

## 테스트

이 프로젝트는 **TDD (테스트 주도 개발)** 방법론을 따릅니다.

### 테스트 실행

```bash
# Watch 모드로 테스트 실행
npm test

# 모든 테스트 실행 및 커버리지 리포트 생성
npm run test:coverage

# CI 환경에서 테스트 실행
npm run test:ci
```

### 테스트 작성 가이드

모든 새로운 기능은 다음 TDD 사이클을 따라 개발합니다:

1. **RED**: 실패하는 테스트를 먼저 작성
2. **GREEN**: 테스트를 통과하는 최소한의 코드 작성
3. **REFACTOR**: 코드 개선 및 리팩토링

#### 테스트 파일 위치

```
src/
├── features/
│   ├── auth/
│   │   ├── __tests__/
│   │   │   └── useGoogleAuth.test.ts
│   ├── meals/
│   │   ├── __tests__/
│   │   │   └── MealList.test.tsx
├── components/
│   └── ui/
│       └── __tests__/
│           └── Button.test.tsx
```

#### 예제 테스트

```typescript
import { render, screen } from '@/test-utils';
import { Button } from '@/components/ui/Button';

describe('Button 컴포넌트', () => {
  it('클릭 이벤트가 올바르게 동작해야 한다', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);

    const button = screen.getByRole('button', { name: '클릭' });
    button.click();

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### 커버리지 목표

- **Statements**: 80% 이상
- **Branches**: 80% 이상
- **Functions**: 80% 이상
- **Lines**: 80% 이상

커버리지 리포트는 `coverage/` 디렉토리에 생성됩니다.

## CI/CD

GitHub Actions를 통해 다음 작업이 자동화됩니다:

- ✅ **Test Workflow**: PR 생성 시 자동 테스트 실행
- ✅ **Build Workflow**: 빌드 검증 및 아티팩트 생성
- ✅ **Lighthouse CI**: 성능 점수 측정 및 리포트

모든 PR은 테스트를 통과하고 커버리지 목표를 달성해야 병합됩니다.

## 기여하기

프로젝트 기여는 언제나 환영합니다. 버그 리포트, 새로운 기능 제안 또는 풀 리퀘스트를 보내주세요.

## 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.