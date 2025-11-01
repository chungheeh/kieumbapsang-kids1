# Contributing to Nurture (키움밥상)

Nurture 프로젝트에 기여해 주셔서 감사합니다! 이 문서는 효과적이고 일관성 있는 기여를 위한 가이드라인을 제공합니다.

## 목차

- [개발 환경 설정](#개발-환경-설정)
- [TDD Workflow](#tdd-workflow)
- [코드 스타일 가이드](#코드-스타일-가이드)
- [Git Commit 규칙](#git-commit-규칙)
- [Pull Request 프로세스](#pull-request-프로세스)
- [테스트 작성 가이드](#테스트-작성-가이드)
- [이슈 생성 가이드](#이슈-생성-가이드)

## 개발 환경 설정

### 필수 요구사항

- **Node.js**: 16.x 이상
- **npm**: 8.x 이상
- **Git**: 최신 버전

### 프로젝트 설정

```bash
# 저장소 클론
git clone https://github.com/your-org/nurture.git
cd nurture

# 의존성 설치
npm install

# 개발 서버 실행
npm start

# 테스트 실행
npm test
```

### 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 필요한 환경 변수를 설정하세요:

```env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_API_VERSION=v1
REACT_APP_ENV=development
```

## TDD Workflow

**모든 새로운 기능과 버그 수정은 반드시 TDD(Test-Driven Development) 방식으로 개발해야 합니다.**

### RED-GREEN-REFACTOR 사이클

#### 1. 🔴 RED: 실패하는 테스트 작성

먼저 **실패하는 테스트**를 작성합니다. 이 단계에서는 아직 구현되지 않은 기능에 대한 테스트를 작성하므로 테스트가 실패해야 합니다.

```typescript
// src/components/ui/__tests__/NewFeature.test.tsx
describe('NewFeature', () => {
  it('should display the correct message', () => {
    render(<NewFeature message="Hello" />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

**테스트 실행**:
```bash
npm test -- NewFeature.test.tsx
# ❌ 테스트가 실패해야 함 (아직 컴포넌트가 없음)
```

#### 2. 🟢 GREEN: 테스트를 통과시키는 최소한의 코드 작성

테스트를 통과시키기 위한 **최소한의 코드만** 작성합니다.

```typescript
// src/components/ui/NewFeature.tsx
interface NewFeatureProps {
  message: string;
}

export const NewFeature: React.FC<NewFeatureProps> = ({ message }) => {
  return <div>{message}</div>;
};
```

**테스트 실행**:
```bash
npm test -- NewFeature.test.tsx
# ✅ 테스트가 통과해야 함
```

#### 3. 🔵 REFACTOR: 코드 개선 및 최적화

테스트를 통과한 코드를 **리팩토링**하여 개선합니다. 이 단계에서도 테스트는 계속 통과해야 합니다.

```typescript
// src/components/ui/NewFeature.tsx
import { cn } from '../../lib/utils';

interface NewFeatureProps {
  message: string;
  className?: string;
}

export const NewFeature: React.FC<NewFeatureProps> = ({
  message,
  className
}) => {
  return (
    <div className={cn('text-gray-900 font-medium', className)}>
      {message}
    </div>
  );
};
```

**테스트 실행**:
```bash
npm test -- NewFeature.test.tsx
# ✅ 테스트가 여전히 통과해야 함
```

### TDD 베스트 프랙티스

#### ✅ 해야 할 것들

- **항상 테스트를 먼저 작성**하세요
- **작은 단위로 반복**하세요 (RED → GREEN → REFACTOR)
- **하나의 테스트는 하나의 기능만** 검증하세요
- **의미 있는 테스트 이름**을 사용하세요
- **테스트 커버리지를 확인**하세요 (`npm test -- --coverage`)
- **실패하는 이유를 이해**하세요

#### ❌ 하지 말아야 할 것들

- 코드를 먼저 작성하고 나중에 테스트를 추가하지 마세요
- 테스트 없이 리팩토링하지 마세요
- 너무 많은 것을 한 번에 테스트하지 마세요
- 구현 세부사항을 테스트하지 마세요 (사용자 관점에서 테스트)
- REFACTOR 단계를 건너뛰지 마세요

### 실전 예제: 버튼 컴포넌트

```typescript
// 1. RED: 테스트 작성
describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
// ❌ 실패

// 2. GREEN: 최소 구현
export const Button = ({ children, onClick }) => (
  <button onClick={onClick}>{children}</button>
);
// ✅ 통과

// 3. REFACTOR: 개선
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, onClick, variant = 'default', ...props }, ref) => (
    <button
      ref={ref}
      onClick={onClick}
      className={cn(buttonVariants({ variant }))}
      {...props}
    >
      {children}
    </button>
  )
);
// ✅ 여전히 통과
```

## 코드 스타일 가이드

### TypeScript/JavaScript

- **TypeScript 사용**: 모든 새 파일은 `.tsx` 또는 `.ts` 확장자 사용
- **명확한 타입 정의**: `any` 사용 지양, 인터페이스 활용
- **함수형 컴포넌트**: 클래스 컴포넌트 대신 함수형 컴포넌트 사용
- **React Hooks**: useState, useEffect 등 적절히 활용

### 코드 포매팅

프로젝트는 ESLint와 Prettier를 사용합니다:

```bash
# 린트 확인
npm run lint

# 자동 수정
npm run lint:fix
```

### 네이밍 컨벤션

- **컴포넌트**: PascalCase (`Button`, `UserProfile`)
- **파일명**: PascalCase for components (`Button.tsx`), camelCase for utilities (`utils.ts`)
- **함수/변수**: camelCase (`getUserInfo`, `isLoading`)
- **상수**: UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`)
- **CSS 클래스**: kebab-case (Tailwind CSS 사용)

### 주석

- **한국어 주석** 사용
- JSDoc 스타일로 함수와 컴포넌트 문서화
- 복잡한 로직에는 설명 주석 추가

```typescript
/**
 * 사용자 정보를 가져오는 함수
 * @param userId - 사용자 ID
 * @returns 사용자 정보 객체
 */
async function getUserInfo(userId: string): Promise<UserInfo> {
  // API 호출 로직
}
```

## Git Commit 규칙

### Commit Message 형식

```
[타입] 간단한 제목

- 변경 사항 상세 설명
- 추가 변경 사항

🤖 Generated with Claude Code

Co-Authored-By: Claude <noreply@anthropic.com>
```

### Commit 타입

- `[추가]`: 새로운 기능 추가
- `[수정]`: 기존 기능 수정
- `[삭제]`: 코드 삭제
- `[버그수정]`: 버그 수정
- `[리팩토링]`: 코드 리팩토링 (기능 변경 없음)
- `[테스트]`: 테스트 추가 또는 수정
- `[문서]`: 문서 업데이트
- `[스타일]`: 코드 포매팅, 세미콜론 누락 등

### Commit 예시

```bash
# 좋은 예
git commit -m "[추가] Button 컴포넌트에 loading 상태 추가

- isLoading prop 추가
- 로딩 중 스피너 표시
- disabled 상태 자동 적용

🤖 Generated with Claude Code

Co-Authored-By: Claude <noreply@anthropic.com>"

# 나쁜 예
git commit -m "버튼 수정"
git commit -m "fix bug"
```

## Pull Request 프로세스

### 1. 브랜치 생성

```bash
# feature 브랜치 생성
git checkout -b feature/user-authentication

# bugfix 브랜치 생성
git checkout -b bugfix/login-error
```

### 2. 작업 및 커밋

- **TDD 방식으로 개발** (RED → GREEN → REFACTOR)
- **작은 단위로 자주 커밋**
- **의미 있는 커밋 메시지** 작성

### 3. Pull Request 생성

PR을 생성할 때 다음 체크리스트를 반드시 확인하세요:

#### ✅ PR 체크리스트

- [ ] **TDD를 따랐나요?** (RED → GREEN → REFACTOR)
- [ ] **모든 테스트가 통과하나요?** (`npm test`)
- [ ] **새 기능에 대한 테스트를 작성했나요?**
- [ ] **코드 커버리지가 유지되거나 증가했나요?**
- [ ] **린트 에러가 없나요?** (`npm run lint`)
- [ ] **타입 에러가 없나요?** (`npm run type-check` if available)
- [ ] **빌드가 성공하나요?** (`npm run build`)
- [ ] **한국어로 주석을 작성했나요?**
- [ ] **관련 이슈를 링크했나요?** (`Closes #123`)

#### PR 템플릿

```markdown
## 변경 사항

간단한 변경 사항 설명

## TDD 준수 확인

- [x] RED: 실패하는 테스트를 먼저 작성했습니다
- [x] GREEN: 테스트를 통과하는 최소한의 코드를 작성했습니다
- [x] REFACTOR: 코드를 리팩토링하고 테스트가 여전히 통과하는지 확인했습니다

## 테스트

- [ ] 단위 테스트 추가/업데이트
- [ ] 통합 테스트 추가/업데이트
- [ ] 모든 테스트 통과 확인

## 관련 이슈

Closes #이슈번호
```

### 4. 코드 리뷰 대응

- 리뷰어의 피드백에 신속하게 대응
- 변경사항은 새로운 커밋으로 추가 (force push 지양)
- 모든 대화가 resolved 되었는지 확인

### 5. Merge

- **Squash and Merge** 권장
- Merge 전 모든 CI 체크가 통과해야 함
- 최소 1명의 승인 필요

## 테스트 작성 가이드

### 테스트 파일 위치

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   └── __tests__/
│   │       └── Button.test.tsx
├── features/
│   └── auth/
│       ├── components/
│       │   └── LoginForm.tsx
│       └── __tests__/
│           └── LoginForm.test.tsx
```

### 테스트 작성 원칙

#### 1. AAA 패턴 (Arrange-Act-Assert)

```typescript
it('should update user name when input changes', () => {
  // Arrange: 테스트 준비
  const { getByRole } = render(<UserProfile />);
  const input = getByRole('textbox', { name: /이름/i });

  // Act: 동작 실행
  fireEvent.change(input, { target: { value: '철수' } });

  // Assert: 결과 검증
  expect(input).toHaveValue('철수');
});
```

#### 2. 사용자 관점에서 테스트

```typescript
// ❌ 구현 세부사항 테스트 (나쁜 예)
it('should set isLoading to true', () => {
  const { result } = renderHook(() => useAuth());
  expect(result.current.isLoading).toBe(true);
});

// ✅ 사용자 경험 테스트 (좋은 예)
it('should show loading spinner while logging in', () => {
  render(<LoginForm />);
  fireEvent.click(screen.getByRole('button', { name: /로그인/i }));
  expect(screen.getByText(/로딩 중/i)).toBeInTheDocument();
});
```

#### 3. 테스트 격리

각 테스트는 독립적이어야 합니다:

```typescript
describe('Counter', () => {
  beforeEach(() => {
    // 각 테스트 전에 초기화
    render(<Counter />);
  });

  it('should start at 0', () => {
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should increment when button clicked', () => {
    fireEvent.click(screen.getByRole('button', { name: '+' }));
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
```

### 테스트 커버리지 목표

- **전체 커버리지**: 최소 70% (목표 90%)
- **새로운 코드**: 90% 이상
- **핵심 비즈니스 로직**: 100%

```bash
# 커버리지 확인
npm test -- --coverage

# 특정 파일 커버리지 확인
npm test -- Button.test.tsx --coverage
```

## 이슈 생성 가이드

### 이슈 타입

- **Bug**: 버그 보고
- **Feature**: 새로운 기능 제안
- **Enhancement**: 기존 기능 개선
- **Documentation**: 문서 개선
- **Question**: 질문

### Bug 이슈 템플릿

```markdown
## 버그 설명

명확하고 간결한 버그 설명

## 재현 방법

1. '...'로 이동
2. '...'를 클릭
3. 오류 발생

## 예상 동작

어떻게 동작해야 하는지

## 실제 동작

실제로 어떻게 동작하는지

## 스크린샷

가능하다면 스크린샷 첨부

## 환경

- OS: [예: macOS]
- 브라우저: [예: Chrome 120]
- 버전: [예: v1.0.0]
```

### Feature 이슈 템플릿

```markdown
## 기능 설명

새로운 기능에 대한 명확한 설명

## 동기

왜 이 기능이 필요한지

## 제안된 구현

어떻게 구현할 것인지

## 대안

고려한 다른 방법들

## 추가 컨텍스트

추가 설명이나 스크린샷
```

## 참고 자료

### TDD 학습 자료

- [Kent C. Dodds - Testing JavaScript](https://testingjavascript.com/)
- [Jest 공식 문서](https://jestjs.io/)
- [React Testing Library 문서](https://testing-library.com/react)
- [Testing Trophy 개념](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications)

### 프로젝트 문서

- [CLAUDE.md](./CLAUDE.md) - Claude Code 작업 가이드
- [README.md](./README.md) - 프로젝트 개요
- [.taskmaster/CLAUDE.md](./.taskmaster/CLAUDE.md) - Task Master 가이드

## 도움이 필요하신가요?

- 💬 GitHub Discussions에 질문 남기기
- 🐛 버그 발견 시 Issue 생성
- 📧 이메일: support@nurture-app.com

---

**기여해 주셔서 감사합니다! 함께 더 나은 Nurture를 만들어 갑시다.** 🌱
