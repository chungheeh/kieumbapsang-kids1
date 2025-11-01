# Testing Guidelines (테스트 작성 가이드)

이 문서는 Nurture (키움밥상) 프로젝트의 테스트 작성 가이드입니다.

## 목차

- [프로젝트 테스트 설정](#프로젝트-테스트-설정)
- [테스트 파일 구조](#테스트-파일-구조)
- [네이밍 규칙](#네이밍-규칙)
- [단위 테스트 (Unit Tests)](#단위-테스트-unit-tests)
- [통합 테스트 (Integration Tests)](#통합-테스트-integration-tests)
- [UI 컴포넌트 테스트](#ui-컴포넌트-테스트)
- [접근성 테스트 (Accessibility Tests)](#접근성-테스트-accessibility-tests)
- [E2E 테스트 (End-to-End Tests)](#e2e-테스트-end-to-end-tests)
- [모킹 가이드](#모킹-가이드)
- [테스트 템플릿](#테스트-템플릿)
- [테스트 실행](#테스트-실행)

## 프로젝트 테스트 설정

### 사용 중인 도구

- **Jest**: JavaScript 테스트 프레임워크
- **React Testing Library**: React 컴포넌트 테스트
- **@testing-library/user-event**: 사용자 상호작용 시뮬레이션
- **jest-axe**: 접근성 자동 검증 (WCAG 준수 확인)
- **MSW (Mock Service Worker)**: API 모킹

### 설정 파일

- `src/setupTests.ts`: Jest 설정 및 전역 모킹
- `src/mocks/`: MSW API 핸들러
- `jest.config.js`: Jest 설정 (필요한 경우)

### 커버리지 목표

- **전체 커버리지**: 70% 이상
- **새로운 코드**: 90% 이상
- **핵심 비즈니스 로직**: 100%

## 테스트 파일 구조

### 디렉토리 구조

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   └── __tests__/
│   │       └── Button.test.tsx
│   └── KakaoMap.tsx
├── features/
│   └── meals/
│       ├── components/
│       │   └── MealCard.tsx
│       └── __tests__/
│           └── MealCard.test.tsx
├── pages/
│   ├── Dashboard.tsx
│   └── __tests__/
│       └── Dashboard.test.tsx
├── contexts/
│   ├── UserContext.tsx
│   └── __tests__/
│       └── UserContext.test.tsx
├── lib/
│   ├── utils.js
│   └── __tests__/
│       └── utils.test.js
└── hooks/
    ├── useGoogleAuth.ts
    └── __tests__/
        └── useGoogleAuth.test.ts
```

### 파일 명명 규칙

- 테스트 파일: `ComponentName.test.tsx` 또는 `functionName.test.ts`
- 테스트 디렉토리: `__tests__/`
- 목업 파일: `__mocks__/ComponentName.tsx`

## 네이밍 규칙

### describe 블록

**영어 사용 권장** (국제 표준, 가독성)

```typescript
describe('Button', () => {
  describe('when disabled', () => {
    // ...
  });
});
```

또는 **한국어 사용 가능** (팀 내부 프로젝트)

```typescript
describe('Button', () => {
  describe('비활성화 상태일 때', () => {
    // ...
  });
});
```

### it/test 블록

**한국어 권장** (명확한 의도 전달)

```typescript
it('클릭 시 onClick 핸들러를 호출해야 한다', () => {
  // ...
});
```

또는 **영어 사용**

```typescript
it('should call onClick handler when clicked', () => {
  // ...
});
```

### 네이밍 패턴

```typescript
// ✅ 좋은 예: 명확하고 구체적
it('should display error message when email is invalid', () => { ... });
it('비밀번호가 8자 미만일 때 에러를 표시해야 한다', () => { ... });

// ❌ 나쁜 예: 불명확
it('works', () => { ... });
it('test button', () => { ... });
```

### 일관성 유지

**프로젝트 내에서 한 가지 스타일을 일관되게 사용**하세요.

현재 프로젝트는 **한국어 it 블록**을 사용하고 있습니다:

```typescript
describe('Button', () => {
  it('children을 올바르게 렌더링해야 한다', () => { ... });
  it('onClick 핸들러를 호출해야 한다', () => { ... });
});
```

## 단위 테스트 (Unit Tests)

### 범위

- 개별 함수
- 유틸리티 메서드
- React 훅
- 순수 함수

### 작성 원칙

1. **한 가지만 테스트**: 각 테스트는 하나의 동작만 검증
2. **독립적**: 다른 테스트에 의존하지 않음
3. **빠름**: 외부 의존성 없이 빠르게 실행
4. **반복 가능**: 실행 순서와 관계없이 항상 같은 결과

### 예제: 유틸리티 함수

```typescript
// src/lib/__tests__/utils.test.ts
import { formatCurrency, formatDate } from '../utils';

describe('formatCurrency', () => {
  it('should format number as Korean won', () => {
    expect(formatCurrency(1000)).toBe('₩1,000');
  });

  it('should handle zero', () => {
    expect(formatCurrency(0)).toBe('₩0');
  });

  it('should handle negative numbers', () => {
    expect(formatCurrency(-500)).toBe('-₩500');
  });

  it('should handle large numbers', () => {
    expect(formatCurrency(1000000)).toBe('₩1,000,000');
  });
});

describe('formatDate', () => {
  it('should format date as YYYY-MM-DD', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('2024-01-15');
  });

  it('should handle invalid date', () => {
    expect(() => formatDate(new Date('invalid'))).toThrow();
  });
});
```

### 예제: React 훅

```typescript
// src/hooks/__tests__/useCounter.test.ts
import { renderHook, act } from '@testing-library/react';
import { useCounter } from '../useCounter';

describe('useCounter', () => {
  it('should initialize with default value 0', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('should initialize with provided value', () => {
    const { result } = renderHook(() => useCounter(10));
    expect(result.current.count).toBe(10);
  });

  it('should increment count', () => {
    const { result } = renderHook(() => useCounter());

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('should decrement count', () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.decrement();
    });

    expect(result.current.count).toBe(4);
  });
});
```

## 통합 테스트 (Integration Tests)

### 범위

- 여러 컴포넌트의 상호작용
- Context + 컴포넌트
- API 호출 + UI 업데이트
- 사용자 플로우

### 작성 원칙

1. **실제 사용 시나리오**: 사용자가 실제로 하는 행동을 테스트
2. **적절한 모킹**: 필요한 외부 의존성만 모킹
3. **비동기 처리**: waitFor, findBy 사용

### 예제: Context + 컴포넌트

```typescript
// src/pages/__tests__/MyPage.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UserProvider } from '../../contexts/UserContext';
import { MyPage } from '../MyPage';

const renderWithUserContext = (component: React.ReactElement) => {
  return render(
    <UserProvider>
      {component}
    </UserProvider>
  );
};

describe('MyPage Integration', () => {
  it('should update user name in context when form is submitted', async () => {
    renderWithUserContext(<MyPage />);

    // 이름 입력
    const nameInput = screen.getByLabelText('이름');
    fireEvent.change(nameInput, { target: { value: '김철수' } });

    // 저장 버튼 클릭
    fireEvent.click(screen.getByRole('button', { name: '저장' }));

    // Context 업데이트 확인
    await waitFor(() => {
      expect(screen.getByText('김철수님')).toBeInTheDocument();
    });
  });
});
```

### 예제: API 호출 + UI 업데이트

```typescript
// src/features/meals/__tests__/MealsList.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MealsList } from '../components/MealsList';
import { server } from '../../../mocks/server';
import { rest } from 'msw';

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

describe('MealsList Integration', () => {
  it('should fetch and display meals from API', async () => {
    const queryClient = createTestQueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <MealsList />
      </QueryClientProvider>
    );

    // 로딩 상태 확인
    expect(screen.getByText('로딩 중...')).toBeInTheDocument();

    // 데이터 로드 대기
    await waitFor(() => {
      expect(screen.getByText('아침: 토스트')).toBeInTheDocument();
    });

    expect(screen.getByText('점심: 김치찌개')).toBeInTheDocument();
    expect(screen.getByText('저녁: 불고기')).toBeInTheDocument();
  });

  it('should display error message when API fails', async () => {
    const queryClient = createTestQueryClient();

    // API 에러 시뮬레이션
    server.use(
      rest.get('/api/meals', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    render(
      <QueryClientProvider client={queryClient}>
        <MealsList />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/오류가 발생했습니다/i)).toBeInTheDocument();
    });
  });
});
```

## UI 컴포넌트 테스트

### 범위

- Props 전달
- 이벤트 핸들링
- 조건부 렌더링
- 스타일링/클래스
- 접근성

### 작성 원칙

1. **사용자 관점**: 사용자가 보고 상호작용하는 것을 테스트
2. **구현 세부사항 지양**: 내부 상태나 메서드가 아닌 결과를 테스트
3. **접근성 우선**: role, label 등을 사용하여 요소 찾기

### 예제: 버튼 컴포넌트

```typescript
// src/components/ui/__tests__/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  it('children을 올바르게 렌더링해야 한다', () => {
    render(<Button>클릭하세요</Button>);
    expect(screen.getByRole('button', { name: '클릭하세요' })).toBeInTheDocument();
  });

  it('onClick 핸들러를 호출해야 한다', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);

    fireEvent.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled 상태일 때 클릭할 수 없어야 한다', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} disabled>클릭</Button>);

    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('isLoading이 true일 때 로딩 스피너를 표시해야 한다', () => {
    render(<Button isLoading>클릭</Button>);

    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByLabelText('로딩 중')).toBeInTheDocument();
  });

  it('variant prop에 따라 적절한 스타일을 적용해야 한다', () => {
    const { container } = render(<Button variant="destructive">삭제</Button>);

    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-red-600');
  });
});
```

### 요소 선택 우선순위

React Testing Library의 권장 우선순위를 따르세요:

```typescript
// ✅ 1순위: getByRole (가장 권장)
screen.getByRole('button', { name: '로그인' });
screen.getByRole('textbox', { name: '이메일' });

// ✅ 2순위: getByLabelText
screen.getByLabelText('비밀번호');

// ✅ 3순위: getByPlaceholderText
screen.getByPlaceholderText('이메일을 입력하세요');

// ✅ 4순위: getByText
screen.getByText('회원가입');

// ✅ 5순위: getByTestId (최후의 수단)
screen.getByTestId('custom-element');

// ❌ 지양: querySelector (DOM 구조에 의존)
container.querySelector('.button');
```

## 접근성 테스트 (Accessibility Tests)

### 범위

- WCAG 준수 확인
- ARIA 속성 검증
- 키보드 접근성
- 스크린 리더 호환성
- 색상 대비 및 포커스 표시

### 작성 원칙

1. **자동 검증 우선**: jest-axe로 기본 접근성 검증
2. **ARIA 속성 검증**: aria-label, aria-current, aria-hidden 등
3. **키보드 접근성**: tabIndex, focus 스타일 확인
4. **별도 테스트 파일**: `*.a11y.test.tsx` 네이밍 컨벤션 사용

### jest-axe 사용법

#### 설정 (setupTests.ts)

```typescript
// jest-axe 커스텀 매처 추가
import { toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);
```

#### 기본 사용 예제

```typescript
// src/components/ui/__tests__/Button.a11y.test.tsx
import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Button } from '../Button';

describe('Button Accessibility Tests', () => {
  it('should have no accessibility violations (default variant)', async () => {
    const { container } = render(<Button>Click me</Button>);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (disabled state)', async () => {
    const { container } = render(<Button disabled>Disabled Button</Button>);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should be keyboard accessible', async () => {
    const { container } = render(<Button>Keyboard Test</Button>);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 버튼이 키보드로 접근 가능한지 확인
    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();
    expect(button).not.toHaveAttribute('tabIndex', '-1');
  });

  it('should have proper focus styles', async () => {
    const { container, getByText } = render(<Button>Focus Test</Button>);

    const button = getByText('Focus Test');

    // focus-visible 클래스 확인
    expect(button.className).toContain('focus-visible:outline-none');
    expect(button.className).toContain('focus-visible:ring-2');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### ARIA 속성 테스트

#### aria-label 검증

```typescript
it('should have accessible navigation links', async () => {
  const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  // 모든 링크가 aria-label을 가져야 함
  expect(getByLabelText('홈')).toBeInTheDocument();
  expect(getByLabelText('성장기록')).toBeInTheDocument();
  expect(getByLabelText('가맹점')).toBeInTheDocument();
  expect(getByLabelText('내정보')).toBeInTheDocument();
});
```

#### aria-current 검증 (활성 페이지)

```typescript
it('should mark active page with aria-current', async () => {
  const { container, getByLabelText } = renderWithRouter(
    <ChildBottomNav />,
    '/home'
  );

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  // 활성 탭은 aria-current="page"를 가져야 함
  const homeLink = getByLabelText('홈');
  expect(homeLink).toHaveAttribute('aria-current', 'page');

  // 비활성 탭은 aria-current를 가지지 않음
  const growthLink = getByLabelText('성장기록');
  expect(growthLink).not.toHaveAttribute('aria-current');
});
```

#### aria-hidden 검증 (장식용 아이콘)

```typescript
it('should have accessible icons (aria-hidden)', async () => {
  const { container } = renderWithRouter(<ChildBottomNav />);

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  // 장식용 아이콘은 aria-hidden="true"를 가져야 함
  const icons = container.querySelectorAll('svg[aria-hidden="true"]');
  expect(icons.length).toBe(4); // 4개 탭
});
```

### 폼 접근성 테스트

```typescript
// src/components/ui/__tests__/Input.a11y.test.tsx
it('should maintain accessibility in forms', async () => {
  const { container } = render(
    <form>
      <div>
        <label htmlFor="username">사용자명</label>
        <Input id="username" name="username" required />
      </div>
      <div>
        <label htmlFor="email">이메일</label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="password">비밀번호</label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          helperText="8자 이상 입력하세요"
        />
      </div>
    </form>
  );

  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

it('should have proper label association', async () => {
  const { container } = render(
    <div>
      <label htmlFor="test-input">테스트 입력</label>
      <Input id="test-input" />
    </div>
  );

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  const input = container.querySelector('#test-input');
  expect(input).toBeInTheDocument();
  expect(input).toHaveAttribute('id', 'test-input');
});
```

### 네비게이션 접근성 테스트

```typescript
// src/components/__tests__/ChildBottomNav.a11y.test.tsx
it('should have proper navigation role', async () => {
  const { container } = renderWithRouter(<ChildBottomNav />);

  const nav = container.querySelector('nav');
  expect(nav).toHaveAttribute('role', 'navigation');
  expect(nav).toHaveAttribute('aria-label', 'Kids Mode 메인 네비게이션');

  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

it('should have proper semantic structure', async () => {
  const { container } = renderWithRouter(<ChildBottomNav />);

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  // nav 요소가 존재해야 함
  const nav = container.querySelector('nav');
  expect(nav).toBeInTheDocument();

  // 4개의 링크가 존재해야 함
  const links = container.querySelectorAll('a');
  expect(links.length).toBe(4);
});
```

### 키보드 접근성 테스트

```typescript
it('should be keyboard accessible', async () => {
  const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  // 모든 링크가 키보드로 접근 가능해야 함
  const homeLink = getByLabelText('홈');
  expect(homeLink).not.toHaveAttribute('tabIndex', '-1');
});

it('should have proper focus styles', async () => {
  const { container, getByLabelText } = renderWithRouter(<ChildBottomNav />);

  const results = await axe(container);
  expect(results).toHaveNoViolations();

  const homeLink = getByLabelText('홈');
  expect(homeLink.className).toContain('focus:outline-none');
  expect(homeLink.className).toContain('focus:ring-2');
});
```

### 접근성 테스트 체크리스트

#### ✅ 필수 검증 항목

1. **자동 검증**
   - [ ] `axe(container)` 실행 및 위반 사항 0개 확인

2. **ARIA 속성**
   - [ ] `aria-label` (인터랙티브 요소)
   - [ ] `aria-current` (활성 페이지/탭)
   - [ ] `aria-hidden` (장식용 아이콘)
   - [ ] `aria-invalid` (폼 에러 상태)
   - [ ] `role` 속성 (banner, navigation 등)

3. **키보드 접근성**
   - [ ] `tabIndex` 검증 (접근 가능/불가능)
   - [ ] 포커스 스타일 (`focus-visible:ring-2`)
   - [ ] disabled 상태 처리

4. **폼 요소**
   - [ ] label과 input 연결 (`htmlFor`, `id`)
   - [ ] 에러 메시지 연결 (`aria-describedby`)
   - [ ] 필수 필드 표시 (`required`, `aria-required`)

5. **semantic HTML**
   - [ ] 적절한 HTML 요소 사용 (`<button>`, `<nav>`, `<header>`)
   - [ ] 제목 계층 구조 (`<h1>` ~ `<h6>`)

### 접근성 테스트 실행

```bash
# 모든 접근성 테스트 실행
npm test -- --testPathPattern="a11y.test.tsx"

# 특정 컴포넌트의 접근성 테스트
npm test -- Button.a11y.test.tsx

# 커버리지와 함께 실행
npm test -- --testPathPattern="a11y.test.tsx" --coverage
```

### 주요 WCAG 기준

- **WCAG 2.1 Level AA** 준수 목표
- **색상 대비**: 4.5:1 이상 (일반 텍스트), 3:1 이상 (큰 텍스트)
- **키보드 접근성**: 모든 기능을 키보드로 사용 가능
- **포커스 표시**: 포커스된 요소가 명확하게 표시
- **대체 텍스트**: 이미지와 아이콘에 적절한 alt 또는 aria-label

### 참고 자료

- [jest-axe GitHub](https://github.com/nickcolley/jest-axe)
- [axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

## 모킹 가이드

### React Router 모킹

```typescript
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ id: '123' }),
}));

test('should navigate to dashboard on success', () => {
  render(<LoginForm />);
  // ... 로그인 동작

  expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
});
```

### React Query 모킹

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      cacheTime: 0,
    },
  },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={createTestQueryClient()}>
    {children}
  </QueryClientProvider>
);

test('should fetch data', async () => {
  render(<DataComponent />, { wrapper });
  // ...
});
```

### MSW (Mock Service Worker)

```typescript
// src/mocks/handlers.ts
import { rest } from 'msw';

export const handlers = [
  rest.get('/api/user', (req, res, ctx) => {
    return res(
      ctx.json({
        id: 1,
        name: '김철수',
        email: 'chulsoo@test.com',
      })
    );
  }),

  rest.post('/api/login', (req, res, ctx) => {
    return res(
      ctx.json({
        token: 'fake-jwt-token',
      })
    );
  }),
];

// src/mocks/server.ts
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);

// src/setupTests.ts
import { server } from './mocks/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### 차트 라이브러리 모킹

```typescript
// Recharts 모킹
jest.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  PieChart: ({ children }: any) => <div data-testid="pie-chart">{children}</div>,
  Pie: () => <div data-testid="pie" />,
  Cell: () => <div data-testid="cell" />,
}));
```

### LocalStorage 모킹

```typescript
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});
```

## 테스트 템플릿

### 기본 컴포넌트 테스트

```typescript
/**
 * ComponentName 컴포넌트 테스트
 *
 * 테스트 범위:
 * - Props 전달 및 렌더링
 * - 이벤트 핸들링
 * - 조건부 렌더링
 * - 접근성
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ComponentName } from '../ComponentName';

describe('ComponentName', () => {
  describe('렌더링', () => {
    it('기본 props로 렌더링되어야 한다', () => {
      render(<ComponentName />);
      // assertions...
    });

    it('children을 올바르게 렌더링해야 한다', () => {
      render(<ComponentName>테스트 내용</ComponentName>);
      expect(screen.getByText('테스트 내용')).toBeInTheDocument();
    });
  });

  describe('이벤트 핸들링', () => {
    it('onClick 핸들러를 호출해야 한다', () => {
      const handleClick = jest.fn();
      render(<ComponentName onClick={handleClick} />);

      fireEvent.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('조건부 렌더링', () => {
    it('isLoading이 true일 때 로딩 상태를 표시해야 한다', () => {
      render(<ComponentName isLoading />);
      expect(screen.getByLabelText('로딩 중')).toBeInTheDocument();
    });
  });

  describe('접근성', () => {
    it('적절한 ARIA 속성을 가져야 한다', () => {
      render(<ComponentName />);
      const element = screen.getByRole('button');
      expect(element).toHaveAttribute('aria-label');
    });
  });
});
```

### Context 테스트

```typescript
/**
 * ContextName 테스트
 *
 * 테스트 범위:
 * - 초기 상태
 * - 상태 업데이트 함수
 * - 여러 컴포넌트 간 상태 공유
 * - 에러 처리
 */

import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { ContextProvider, useContext } from '../Context';

const TestComponent = () => {
  const { state, updateState } = useContext();

  return (
    <div>
      <div data-testid="state">{state.value}</div>
      <button onClick={() => updateState({ value: 'new' })}>
        Update
      </button>
    </div>
  );
};

describe('ContextName', () => {
  describe('초기 상태', () => {
    it('기본값으로 초기화되어야 한다', () => {
      render(
        <ContextProvider>
          <TestComponent />
        </ContextProvider>
      );

      expect(screen.getByTestId('state')).toHaveTextContent('default');
    });
  });

  describe('상태 업데이트', () => {
    it('상태를 업데이트할 수 있어야 한다', () => {
      render(
        <ContextProvider>
          <TestComponent />
        </ContextProvider>
      );

      act(() => {
        screen.getByRole('button').click();
      });

      expect(screen.getByTestId('state')).toHaveTextContent('new');
    });
  });

  describe('에러 처리', () => {
    it('Provider 없이 사용하면 에러를 발생시켜야 한다', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        render(<TestComponent />);
      }).toThrow('useContext must be used within a Provider');

      consoleSpy.mockRestore();
    });
  });
});
```

### 비동기 테스트

```typescript
/**
 * 비동기 동작 테스트
 *
 * 테스트 범위:
 * - API 호출
 * - 로딩 상태
 * - 성공 처리
 * - 에러 처리
 */

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AsyncComponent } from '../AsyncComponent';

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

describe('AsyncComponent', () => {
  it('로딩 상태를 표시해야 한다', () => {
    render(
      <QueryClientProvider client={createTestQueryClient()}>
        <AsyncComponent />
      </QueryClientProvider>
    );

    expect(screen.getByText('로딩 중...')).toBeInTheDocument();
  });

  it('성공 시 데이터를 표시해야 한다', async () => {
    render(
      <QueryClientProvider client={createTestQueryClient()}>
        <AsyncComponent />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('데이터 로드 완료')).toBeInTheDocument();
    });
  });

  it('에러 발생 시 에러 메시지를 표시해야 한다', async () => {
    // MSW에서 에러 응답 설정
    server.use(
      rest.get('/api/data', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    render(
      <QueryClientProvider client={createTestQueryClient()}>
        <AsyncComponent />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/오류가 발생했습니다/i)).toBeInTheDocument();
    });
  });
});
```

## E2E 테스트 (End-to-End Tests)

E2E 테스트는 사용자 플로우를 처음부터 끝까지 검증하는 테스트입니다. 이 프로젝트에서는 **Cypress**를 1순위로 권장하며, 크로스 브라우저 및 모바일 테스트가 필요한 경우 **Playwright**를 대안으로 고려할 수 있습니다.

### 도구 비교 및 선택

자세한 비교 분석은 [E2E Testing Evaluation](./docs/E2E_TESTING_EVALUATION.md)을 참조하세요.

- **1순위 권장: Cypress**
  - React 19.1과 완벽 호환
  - 실시간 리로드 및 Time Travel Debugging
  - 직관적인 API와 낮은 학습 곡선
  - 기존 MSW와 유사한 네트워크 모킹

- **2순위 대안: Playwright**
  - 크로스 브라우저 테스트 (Chrome, Firefox, Safari)
  - 모바일 에뮬레이션 및 터치 제스처 지원
  - 병렬 실행 성능 우수 (무료)
  - Headless 모드 CI/CD 최적화

### Cypress 설치 및 설정

#### 1. 설치

```bash
# Cypress 설치
npm install --save-dev cypress@^13.0.0

# TypeScript 지원
npm install --save-dev @cypress/webpack-preprocessor ts-loader

# Accessibility 테스트
npm install --save-dev cypress-axe axe-core
```

#### 2. 초기화

```bash
# Cypress 설정 파일 및 디렉토리 생성
npx cypress open
```

실행 후 자동으로 생성되는 디렉토리:
```
cypress/
├── e2e/              # E2E 테스트 파일
├── fixtures/         # 테스트 데이터
├── support/          # 커스텀 명령어 및 설정
└── downloads/        # 다운로드 파일
```

#### 3. Cypress 설정 (cypress.config.ts)

프로젝트 루트에 `cypress.config.ts` 생성:

```typescript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // 베이스 URL 설정
    baseUrl: 'http://localhost:3000',

    // 뷰포트 크기 (모바일 우선)
    viewportWidth: 375,
    viewportHeight: 667,

    // 재시도 설정
    retries: {
      runMode: 2,    // CI에서 2번 재시도
      openMode: 0    // 로컬에서는 재시도 없음
    },

    // 테스트 파일 패턴
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',

    // 비디오 녹화 (실패 시만)
    video: true,
    videoCompression: 32,
    videosFolder: 'cypress/videos',

    // 스크린샷 설정
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',

    // 타임아웃 설정
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,

    setupNodeEvents(on, config) {
      // 플러그인 로드
      return config;
    },
  },

  // 컴포넌트 테스트 설정 (선택 사항)
  component: {
    devServer: {
      framework: 'react',
      bundler: 'webpack',
    },
    specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}',
  },
});
```

#### 4. TypeScript 지원 (cypress/tsconfig.json)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "types": ["cypress", "node"],
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "strict": true
  },
  "include": [
    "**/*.ts",
    "**/*.tsx"
  ]
}
```

#### 5. 커스텀 명령어 설정 (cypress/support/commands.ts)

```typescript
/// <reference types="cypress" />

// Google OAuth 로그인 Mock
Cypress.Commands.add('loginWithGoogle', (user = {
  name: '테스트 사용자',
  email: 'test@example.com',
  googleId: 'mock-google-id-12345'
}) => {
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

// 접근성 테스트
import 'cypress-axe';

Cypress.Commands.add('checkA11y', (context?: string | Node, options?: any) => {
  cy.injectAxe();
  cy.checkA11y(context, {
    runOnly: ['wcag2a', 'wcag2aa'],
    ...options
  });
});

// TypeScript 타입 선언
declare global {
  namespace Cypress {
    interface Chainable {
      loginWithGoogle(user?: { name: string; email: string; googleId: string }): Chainable<void>;
      checkA11y(context?: string | Node, options?: any): Chainable<void>;
    }
  }
}

export {};
```

#### 6. E2E 테스트 예제 (cypress/e2e/login.cy.ts)

```typescript
describe('Login Flow', () => {
  beforeEach(() => {
    // 로컬스토리지 및 쿠키 초기화
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it('should login with Google and navigate to dashboard', () => {
    // Google OAuth Mock
    cy.intercept('POST', '**/auth/google/callback', {
      statusCode: 200,
      body: {
        token: 'mock-jwt-token',
        user: {
          name: '테스트 사용자',
          email: 'test@example.com'
        }
      }
    }).as('googleAuth');

    // Start 페이지 방문
    cy.visit('/');
    cy.contains('시작하기').click();

    // Login 페이지
    cy.url().should('include', '/login');
    cy.get('[data-testid="google-login-btn"]').click();

    // OAuth 완료 대기
    cy.wait('@googleAuth');

    // Additional Info 페이지로 이동
    cy.url().should('include', '/additional-info');

    // 추가 정보 입력
    cy.get('input[name="name"]').type('테스트 사용자');
    cy.get('input[name="birthDate"]').type('2010-01-15');
    cy.get('input[name="height"]').type('145');
    cy.get('input[name="weight"]').type('38');
    cy.get('button[type="submit"]').click();

    // Dashboard로 이동 확인
    cy.url().should('include', '/home');
    cy.contains('테스트 사용자').should('be.visible');
  });

  it('should have no accessibility violations on login page', () => {
    cy.visit('/login');
    cy.checkA11y();
  });
});
```

#### 7. 식사 추가 테스트 예제 (cypress/e2e/meal-tracking.cy.ts)

```typescript
describe('Meal Tracking Flow', () => {
  beforeEach(() => {
    // 로그인 상태로 시작
    cy.loginWithGoogle();
    cy.visit('/home');
  });

  it('should add a new meal and see it in the meal list', () => {
    // FAB 버튼 클릭
    cy.get('[data-testid="add-meal-fab"]').click();

    // 식사 정보 입력
    cy.get('select[name="mealType"]').select('점심');
    cy.get('input[name="date"]').type('2025-11-02');
    cy.get('input[name="time"]').type('12:30');

    // 음식 항목 추가
    cy.get('[data-testid="add-food-btn"]').click();
    cy.get('input[name="foodName"]').type('현미밥');
    cy.get('input[name="amount"]').type('210');
    cy.get('select[name="unit"]').select('g');

    // 저장
    cy.get('button[type="submit"]').click();

    // 성공 토스트 확인
    cy.contains('식사가 추가되었습니다').should('be.visible');

    // Meals 페이지에서 확인
    cy.visit('/meals');
    cy.contains('현미밥').should('be.visible');
    cy.contains('210g').should('be.visible');
  });

  it('should display nutrition analysis chart', () => {
    cy.visit('/stats');

    // 차트 렌더링 확인
    cy.get('canvas').should('be.visible');

    // 영양소 데이터 표시 확인
    cy.contains('칼로리').should('be.visible');
    cy.contains('단백질').should('be.visible');
    cy.contains('탄수화물').should('be.visible');

    // 접근성 검증
    cy.checkA11y();
  });
});
```

#### 8. 실행 명령어

package.json에 스크립트 추가:

```json
{
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "cypress:run:chrome": "cypress run --browser chrome",
    "cypress:run:firefox": "cypress run --browser firefox",
    "test:e2e": "start-server-and-test start http://localhost:3000 cypress:run"
  }
}
```

```bash
# Interactive 모드 (개발 시 권장)
npm run cypress:open

# Headless 모드 (CI/CD)
npm run cypress:run

# 특정 브라우저
npm run cypress:run:chrome

# 앱 시작 + E2E 테스트 실행
npm run test:e2e
```

---

### Playwright 설치 및 설정

#### 1. 설치

```bash
# Playwright 설치 (브라우저 자동 설치 포함)
npm install --save-dev @playwright/test@^1.43.0

# 브라우저 설치 (Chrome, Firefox, WebKit)
npx playwright install

# 의존성만 설치 (이미 설치된 경우)
npx playwright install-deps
```

#### 2. 초기화

```bash
# Playwright 설정 파일 생성
npx playwright init
```

생성되는 파일/디렉토리:
```
tests/                     # E2E 테스트 파일
tests-examples/            # 예제 테스트
playwright.config.ts       # 설정 파일
```

#### 3. Playwright 설정 (playwright.config.ts)

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // 테스트 디렉토리
  testDir: './tests',

  // 병렬 실행 설정
  fullyParallel: true,

  // CI에서만 재시도
  retries: process.env.CI ? 2 : 0,

  // 워커 수 (병렬 처리)
  workers: process.env.CI ? 1 : undefined,

  // Reporter 설정
  reporter: [
    ['html'],
    ['list'],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],

  // 공통 설정
  use: {
    // 베이스 URL
    baseURL: 'http://localhost:3000',

    // 스크린샷 (실패 시만)
    screenshot: 'only-on-failure',

    // 비디오 녹화 (실패 시만)
    video: 'retain-on-failure',

    // Trace (실패 시 디버깅용)
    trace: 'on-first-retry',
  },

  // 프로젝트별 설정 (브라우저/디바이스)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  // 개발 서버 자동 시작
  webServer: {
    command: 'npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
```

#### 4. Playwright Fixtures (tests/fixtures.ts)

```typescript
import { test as base } from '@playwright/test';

type TestUser = {
  name: string;
  email: string;
  googleId: string;
};

// 커스텀 픽스처 정의
export const test = base.extend<{
  authenticatedPage: any;
}>({
  authenticatedPage: async ({ page }, use) => {
    // Google OAuth Mock
    await page.route('**/auth/google/callback', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          token: 'mock-jwt-token',
          user: {
            name: '테스트 사용자',
            email: 'test@example.com',
            googleId: 'mock-google-id-12345'
          }
        })
      });
    });

    await page.goto('/login');
    await page.click('[data-testid="google-login-btn"]');
    await page.waitForURL('**/home');

    await use(page);
  },
});

export { expect } from '@playwright/test';
```

#### 5. E2E 테스트 예제 (tests/login.spec.ts)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    // 스토리지 초기화
    await page.context().clearCookies();
  });

  test('should login with Google and navigate to dashboard', async ({ page }) => {
    // Google OAuth Mock
    await page.route('**/auth/google/callback', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          token: 'mock-jwt-token',
          user: {
            name: '테스트 사용자',
            email: 'test@example.com'
          }
        })
      });
    });

    // Start 페이지 방문
    await page.goto('/');
    await page.click('text=시작하기');

    // Login 페이지
    await expect(page).toHaveURL(/.*login/);
    await page.click('[data-testid="google-login-btn"]');

    // Additional Info 페이지
    await expect(page).toHaveURL(/.*additional-info/);

    // 추가 정보 입력
    await page.fill('input[name="name"]', '테스트 사용자');
    await page.fill('input[name="birthDate"]', '2010-01-15');
    await page.fill('input[name="height"]', '145');
    await page.fill('input[name="weight"]', '38');
    await page.click('button[type="submit"]');

    // Dashboard로 이동 확인
    await expect(page).toHaveURL(/.*home/);
    await expect(page.locator('text=테스트 사용자')).toBeVisible();
  });

  test('should have no accessibility violations', async ({ page }) => {
    const { AxeBuilder } = await import('@axe-core/playwright');

    await page.goto('/login');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
```

#### 6. Kids Mode 테스트 예제 (tests/kids-mode.spec.ts)

```typescript
import { test, expect } from './fixtures';

test.describe('Kids Mode', () => {
  test('should toggle Kids Mode and display child-friendly UI', async ({ authenticatedPage: page }) => {
    await page.goto('/home');

    // Kids Mode 토글 클릭
    await page.click('[data-testid="kids-mode-toggle"]');

    // ChildHeader 렌더링 확인
    await expect(page.locator('[data-testid="child-header"]')).toBeVisible();

    // ChildBottomNav 확인
    const nav = page.locator('nav[aria-label="Kids Mode 메인 네비게이션"]');
    await expect(nav).toBeVisible();

    // 4개 탭 확인
    await expect(page.locator('a[aria-label="홈"]')).toBeVisible();
    await expect(page.locator('a[aria-label="성장기록"]')).toBeVisible();
    await expect(page.locator('a[aria-label="가맹점"]')).toBeVisible();
    await expect(page.locator('a[aria-label="내정보"]')).toBeVisible();

    // active 탭 aria-current 확인
    const homeLink = page.locator('a[aria-label="홈"]');
    await expect(homeLink).toHaveAttribute('aria-current', 'page');

    // 기본 모드로 복귀
    await page.click('button[aria-label="기본 모드로 변경"]');
    await expect(page.locator('[data-testid="child-header"]')).not.toBeVisible();
  });

  test('should navigate growth page and display chart', async ({ authenticatedPage: page }) => {
    await page.goto('/home');
    await page.click('[data-testid="kids-mode-toggle"]');

    // 성장기록 탭 클릭
    await page.click('a[aria-label="성장기록"]');
    await expect(page).toHaveURL(/.*growth/);

    // 차트 렌더링 확인
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();

    // 성장 데이터 표시 확인
    await expect(page.locator('text=/신장|체중/')).toBeVisible();
  });
});
```

#### 7. 실행 명령어

package.json에 스크립트 추가:

```json
{
  "scripts": {
    "playwright:test": "playwright test",
    "playwright:test:chromium": "playwright test --project=chromium",
    "playwright:test:firefox": "playwright test --project=firefox",
    "playwright:test:webkit": "playwright test --project=webkit",
    "playwright:test:mobile": "playwright test --project='Mobile Chrome' --project='Mobile Safari'",
    "playwright:report": "playwright show-report",
    "playwright:ui": "playwright test --ui",
    "playwright:debug": "playwright test --debug"
  }
}
```

```bash
# 모든 브라우저에서 테스트 실행
npm run playwright:test

# 특정 브라우저
npm run playwright:test:chromium

# UI 모드 (인터랙티브)
npm run playwright:ui

# 디버그 모드
npm run playwright:debug

# HTML 리포트 보기
npm run playwright:report
```

---

### CI/CD 통합

#### GitHub Actions (Cypress)

`.github/workflows/e2e-cypress.yml`:

```yaml
name: Cypress E2E Tests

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
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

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
          wait-on-timeout: 120
          config-file: cypress.config.ts

      - name: Upload screenshots
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: cypress-screenshots-${{ matrix.browser }}
          path: cypress/screenshots

      - name: Upload videos
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: cypress-videos-${{ matrix.browser }}
          path: cypress/videos
```

#### GitHub Actions (Playwright)

`.github/workflows/e2e-playwright.yml`:

```yaml
name: Playwright E2E Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  playwright-run:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Run Playwright tests
        run: npx playwright test --shard=${{ matrix.shard }}/4

      - name: Upload test results
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report-${{ matrix.shard }}
          path: playwright-report/
          retention-days: 30
```

---

### 문제 해결 (Troubleshooting)

#### Cypress

**문제: "cy.visit() failed trying to load"**
```bash
# 해결: baseUrl 확인
# cypress.config.ts에서 baseUrl이 올바른지 확인
baseUrl: 'http://localhost:3000'

# 또는 앱이 실행 중인지 확인
npm start
```

**문제: "Timed out retrying"**
```typescript
// 해결: 타임아웃 증가
cy.get('[data-testid="slow-element"]', { timeout: 30000 })
  .should('be.visible');
```

**문제: Flaky 테스트 (간헐적 실패)**
```typescript
// 해결 1: 명시적 대기
cy.wait('@apiCall');

// 해결 2: 조건 대기
cy.get('[data-testid="loading"]').should('not.exist');
cy.get('[data-testid="content"]').should('be.visible');

// 해결 3: 재시도 설정
retries: {
  runMode: 2,
  openMode: 0
}
```

#### Playwright

**문제: "Browser not found"**
```bash
# 해결: 브라우저 재설치
npx playwright install
npx playwright install-deps
```

**문제: "page.goto: Timeout 30000ms exceeded"**
```typescript
// 해결: 타임아웃 증가
await page.goto('/', { timeout: 60000 });

// 또는 네트워크 대기
await page.goto('/', { waitUntil: 'networkidle' });
```

**문제: CI에서 테스트 실패 (로컬에서는 성공)**
```typescript
// 해결 1: 헤드리스 모드 테스트
npx playwright test --headed

// 해결 2: 스크린샷 확인
screenshot: 'on',
video: 'on',

// 해결 3: Trace 활성화
trace: 'on',
```

---

### 베스트 프랙티스

#### ✅ E2E 테스트 작성 원칙

1. **Critical Path 우선**: 로그인, 결제, 핵심 기능부터 테스트
2. **사용자 관점**: 실제 사용자 시나리오를 기반으로 작성
3. **독립성 유지**: 각 테스트는 독립적으로 실행 가능해야 함
4. **명시적 대기**: `cy.wait()` 대신 `cy.get().should()` 사용
5. **Data Attributes 사용**: `data-testid` 속성으로 요소 선택
6. **Mock 전략**: 외부 API는 Mock 처리 (Google OAuth, Kakao Maps)
7. **성능 고려**: 전체 테스트 실행 시간 15분 이내 목표

#### ❌ 피해야 할 패턴

1. querySelector, XPath 사용 지양
2. 고정 sleep/wait 사용하지 않기
3. 하드코딩된 URL 대신 baseUrl 사용
4. 테스트 간 의존성 만들지 않기
5. 과도한 E2E 테스트 (단위 테스트로 충분한 경우)

---

### 추가 참고 자료

- [E2E 테스트 계획](./docs/E2E_TEST_PLAN.md)
- [E2E 도구 비교 분석](./docs/E2E_TESTING_EVALUATION.md)
- [Cypress 공식 문서](https://docs.cypress.io/)
- [Playwright 공식 문서](https://playwright.dev/)

## 테스트 실행

### 기본 명령어

```bash
# 모든 테스트 실행
npm test

# Watch 모드로 실행
npm test -- --watch

# 특정 파일만 테스트
npm test -- Button.test.tsx

# 특정 패턴 매칭
npm test -- --testNamePattern="Button"

# 커버리지 확인
npm test -- --coverage

# 특정 파일의 커버리지 확인
npm test -- Button.test.tsx --coverage
```

### 유용한 옵션

```bash
# 변경된 파일만 테스트
npm test -- --onlyChanged

# 실패한 테스트만 재실행
npm test -- --onlyFailures

# Verbose 모드 (자세한 출력)
npm test -- --verbose

# 단일 실행 (CI 환경)
npm test -- --ci --coverage --maxWorkers=2
```

### Watch 모드 단축키

- `a`: 모든 테스트 실행
- `f`: 실패한 테스트만 실행
- `p`: 파일명으로 필터링
- `t`: 테스트명으로 필터링
- `q`: 종료
- `Enter`: 테스트 재실행

## 베스트 프랙티스 요약

### ✅ DO

1. **TDD 사이클 따르기** (RED-GREEN-REFACTOR)
2. **사용자 관점에서 테스트** (구현 세부사항 지양)
3. **AAA 패턴 사용** (Arrange-Act-Assert)
4. **명확한 테스트 이름** 사용
5. **독립적인 테스트** 작성
6. **적절한 쿼리 우선순위** 사용 (getByRole > getByLabelText > ...)
7. **비동기 처리 올바르게** (waitFor, findBy)
8. **테스트 커버리지 확인**

### ❌ DON'T

1. 구현 세부사항 테스트하지 않기
2. 테스트 간 의존성 만들지 않기
3. 너무 많은 것을 한 테스트에서 검증하지 않기
4. querySelector 사용 지양
5. 테스트 없이 리팩토링하지 않기
6. REFACTOR 단계 건너뛰지 않기

## 참고 자료

- [React Testing Library 문서](https://testing-library.com/react)
- [Jest 문서](https://jestjs.io/)
- [MSW 문서](https://mswjs.io/)
- [TDD_GUIDE.md](./TDD_GUIDE.md) - TDD 모범 사례
- [CONTRIBUTING.md](./CONTRIBUTING.md) - 기여 가이드

---

**질문이나 제안이 있다면 팀 채널에 공유해 주세요!**
