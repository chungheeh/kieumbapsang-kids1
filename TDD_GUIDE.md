# TDD (Test-Driven Development) 완벽 가이드

## 목차

- [TDD란 무엇인가?](#tdd란-무엇인가)
- [TDD의 핵심 원칙](#tdd의-핵심-원칙)
- [TDD 모범 사례](#tdd-모범-사례)
- [흔한 실수와 해결 방법](#흔한-실수와-해결-방법)
- [실전 팁](#실전-팁)
- [테스트 종류별 가이드](#테스트-종류별-가이드)
- [전문가 자료](#전문가-자료)

## TDD란 무엇인가?

Test-Driven Development (TDD)는 **테스트를 먼저 작성하고, 그 테스트를 통과시키는 코드를 작성하는** 개발 방법론입니다.

### RED-GREEN-REFACTOR 사이클

```
🔴 RED     → 실패하는 테스트 작성
   ↓
🟢 GREEN   → 테스트를 통과하는 최소한의 코드 작성
   ↓
🔵 REFACTOR → 코드 개선 (테스트는 계속 통과)
   ↓
   반복
```

## TDD의 핵심 원칙

### 1. 테스트를 먼저 작성한다

```typescript
// ❌ 잘못된 방법: 코드를 먼저 작성
function calculateBMI(height: number, weight: number): number {
  return weight / (height * height);
}

// 그 다음 테스트 작성
test('should calculate BMI correctly', () => { ... });
```

```typescript
// ✅ 올바른 방법: 테스트를 먼저 작성
test('should calculate BMI correctly', () => {
  const bmi = calculateBMI(1.75, 70);
  expect(bmi).toBeCloseTo(22.86, 2);
});

// 그 다음 구현
function calculateBMI(height: number, weight: number): number {
  return weight / (height * height);
}
```

### 2. 한 번에 하나의 기능만 테스트한다

```typescript
// ❌ 잘못된 방법: 너무 많은 것을 한 번에 테스트
test('user profile', () => {
  const user = createUser({ name: 'John', age: 30 });
  expect(user.name).toBe('John');
  expect(user.age).toBe(30);
  expect(user.isAdult()).toBe(true);
  expect(user.canDrive()).toBe(true);
  expect(user.getBirthYear()).toBe(1994);
});
```

```typescript
// ✅ 올바른 방법: 하나의 개념씩 테스트
test('should create user with name and age', () => {
  const user = createUser({ name: 'John', age: 30 });
  expect(user.name).toBe('John');
  expect(user.age).toBe(30);
});

test('should determine if user is adult', () => {
  const adult = createUser({ name: 'John', age: 30 });
  const minor = createUser({ name: 'Jane', age: 15 });

  expect(adult.isAdult()).toBe(true);
  expect(minor.isAdult()).toBe(false);
});
```

### 3. 최소한의 코드로 테스트를 통과시킨다

```typescript
// 🔴 RED: 테스트 작성
test('should greet user by name', () => {
  expect(greet('철수')).toBe('안녕하세요, 철수님!');
});

// 🟢 GREEN: 최소한의 구현
function greet(name: string): string {
  return '안녕하세요, 철수님!'; // 하드코딩도 OK!
}

// 🔴 RED: 두 번째 테스트 추가
test('should greet different users', () => {
  expect(greet('영희')).toBe('안녕하세요, 영희님!');
});

// 🟢 GREEN: 이제 일반화
function greet(name: string): string {
  return `안녕하세요, ${name}님!`;
}

// 🔵 REFACTOR: 코드 개선 (필요한 경우)
```

## TDD 모범 사례

### ✅ DO: 해야 할 것들

#### 1. 사용자 관점에서 테스트 작성

```typescript
// ❌ 구현 세부사항 테스트
test('should call setState with loading true', () => {
  const { result } = renderHook(() => useAuth());
  expect(result.current.isLoading).toBe(true);
});

// ✅ 사용자가 보는 것 테스트
test('should show loading spinner while logging in', () => {
  render(<LoginForm />);
  const button = screen.getByRole('button', { name: '로그인' });
  fireEvent.click(button);

  expect(screen.getByLabelText('로딩 중')).toBeInTheDocument();
});
```

#### 2. AAA 패턴 사용 (Arrange-Act-Assert)

```typescript
test('should add item to cart', () => {
  // Arrange: 준비
  const cart = new ShoppingCart();
  const item = { id: 1, name: '사과', price: 1000 };

  // Act: 실행
  cart.addItem(item);

  // Assert: 검증
  expect(cart.getItems()).toHaveLength(1);
  expect(cart.getTotal()).toBe(1000);
});
```

#### 3. 명확한 테스트 이름 사용

```typescript
// ❌ 불명확한 이름
test('test1', () => { ... });
test('button', () => { ... });

// ✅ 명확한 이름
test('should disable submit button when form is invalid', () => { ... });
test('should show error message when email is invalid', () => { ... });
```

#### 4. 각 테스트를 독립적으로 유지

```typescript
// ❌ 테스트 간 상태 공유
let user: User;

test('create user', () => {
  user = createUser({ name: 'John' });
  expect(user.name).toBe('John');
});

test('update user', () => {
  user.updateName('Jane'); // 이전 테스트에 의존
  expect(user.name).toBe('Jane');
});

// ✅ 독립적인 테스트
test('should create user with name', () => {
  const user = createUser({ name: 'John' });
  expect(user.name).toBe('John');
});

test('should update user name', () => {
  const user = createUser({ name: 'John' });
  user.updateName('Jane');
  expect(user.name).toBe('Jane');
});
```

#### 5. 테스트 커버리지 확인

```bash
# 전체 커버리지 확인
npm test -- --coverage

# 특정 파일 커버리지 확인
npm test -- Button.test.tsx --coverage

# 목표:
# - 전체 커버리지: 70% 이상
# - 새로운 코드: 90% 이상
# - 핵심 비즈니스 로직: 100%
```

### ❌ DON'T: 하지 말아야 할 것들

#### 1. 코드를 먼저 작성하지 마세요

```typescript
// ❌ Anti-pattern
// 1. 코드 작성
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 2. 나중에 테스트 추가
test('validates email', () => {
  expect(validateEmail('test@test.com')).toBe(true);
});
```

이렇게 하면:
- 테스트가 실제로 실패하는 것을 보지 못함
- 테스트가 코드를 검증하는지 확신할 수 없음
- 불필요한 코드를 작성할 가능성이 높음

#### 2. 테스트 없이 리팩토링하지 마세요

```typescript
// ❌ 위험한 리팩토링
// 테스트 없이 코드 변경
function calculateTotal(items: Item[]): number {
  // 리팩토링 중...
  // 버그가 생겼는지 모름!
}

// ✅ 안전한 리팩토링
// 1. 먼저 테스트 작성/확인
test('calculates total correctly', () => {
  const items = [{ price: 100 }, { price: 200 }];
  expect(calculateTotal(items)).toBe(300);
});

// 2. 리팩토링
function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// 3. 테스트가 여전히 통과하는지 확인
```

#### 3. REFACTOR 단계를 건너뛰지 마세요

```typescript
// 🔴 RED
test('should format phone number', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678');
});

// 🟢 GREEN
function formatPhone(phone: string): string {
  return phone.slice(0,3) + '-' + phone.slice(3,7) + '-' + phone.slice(7);
}

// 🔵 REFACTOR (이 단계를 건너뛰지 마세요!)
function formatPhone(phone: string): string {
  const parts = [
    phone.slice(0, 3),
    phone.slice(3, 7),
    phone.slice(7)
  ];
  return parts.join('-');
}
```

## 흔한 실수와 해결 방법

### 실수 1: 너무 큰 단위로 테스트

**문제:**
```typescript
test('entire user registration flow', () => {
  // 회원가입
  // 이메일 인증
  // 프로필 작성
  // 설정 저장
  // ... 50줄의 테스트 코드
});
```

**해결:**
```typescript
describe('User Registration', () => {
  test('should create user account', () => { ... });
  test('should send verification email', () => { ... });
  test('should verify email token', () => { ... });
  test('should save user profile', () => { ... });
});
```

### 실수 2: 구현 세부사항 테스트

**문제:**
```typescript
test('should call API with correct parameters', () => {
  const spy = jest.spyOn(api, 'fetchUser');
  renderComponent();
  expect(spy).toHaveBeenCalledWith({ id: 1, include: 'profile' });
});
```

**해결:**
```typescript
test('should display user profile after loading', async () => {
  render(<UserProfile userId={1} />);

  await waitFor(() => {
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });
});
```

### 실수 3: 테스트가 너무 느림

**문제:**
```typescript
test('should process data', async () => {
  await new Promise(resolve => setTimeout(resolve, 5000)); // 5초 대기
  // ...
});
```

**해결:**
```typescript
// 타이머 모킹 사용
jest.useFakeTimers();

test('should process data', () => {
  processData();
  jest.advanceTimersByTime(5000);
  expect(result).toBeDefined();
});

jest.useRealTimers();
```

### 실수 4: 테스트가 서로 의존

**문제:**
```typescript
describe('Shopping Cart', () => {
  let cart: ShoppingCart;

  test('add item', () => {
    cart = new ShoppingCart();
    cart.addItem(item1);
  });

  test('remove item', () => {
    cart.removeItem(item1); // 이전 테스트에 의존!
  });
});
```

**해결:**
```typescript
describe('Shopping Cart', () => {
  let cart: ShoppingCart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  test('should add item', () => {
    cart.addItem(item1);
    expect(cart.getItems()).toHaveLength(1);
  });

  test('should remove item', () => {
    cart.addItem(item1);
    cart.removeItem(item1);
    expect(cart.getItems()).toHaveLength(0);
  });
});
```

### 실수 5: 테스트 데이터가 불명확

**문제:**
```typescript
test('calculates correctly', () => {
  expect(calculate(5, 3)).toBe(8);
});
```

**해결:**
```typescript
test('should add two numbers correctly', () => {
  const firstNumber = 5;
  const secondNumber = 3;
  const expectedSum = 8;

  const result = add(firstNumber, secondNumber);

  expect(result).toBe(expectedSum);
});
```

## 실전 팁

### 팁 1: 테스트 먼저, 항상

매일 아침 코드를 작성하기 전에 이렇게 자문하세요:
> "이 기능이 올바르게 작동하는지 어떻게 알 수 있을까?"

답을 테스트로 작성하세요.

### 팁 2: 실패를 먼저 보세요

새로운 테스트를 작성했다면:
1. **먼저 실행해서 실패하는 것을 확인**
2. 코드 작성
3. 테스트가 통과하는 것을 확인

이렇게 하면 테스트가 실제로 무언가를 검증하고 있다는 것을 알 수 있습니다.

### 팁 3: 작은 단계로 진행

```typescript
// 🔴 RED 1: 가장 간단한 케이스
test('should handle empty array', () => {
  expect(sum([])).toBe(0);
});

// 🟢 GREEN 1
function sum(numbers: number[]): number {
  return 0;
}

// 🔴 RED 2: 다음 케이스
test('should sum single number', () => {
  expect(sum([5])).toBe(5);
});

// 🟢 GREEN 2
function sum(numbers: number[]): number {
  return numbers[0] || 0;
}

// 🔴 RED 3: 일반적인 케이스
test('should sum multiple numbers', () => {
  expect(sum([1, 2, 3])).toBe(6);
});

// 🟢 GREEN 3
function sum(numbers: number[]): number {
  return numbers.reduce((a, b) => a + b, 0);
}
```

### 팁 4: 테스트 이름으로 문서화

```typescript
describe('UserAuthentication', () => {
  describe('when credentials are valid', () => {
    it('should return user token', () => { ... });
    it('should set authentication cookie', () => { ... });
    it('should redirect to dashboard', () => { ... });
  });

  describe('when credentials are invalid', () => {
    it('should show error message', () => { ... });
    it('should not set authentication cookie', () => { ... });
    it('should remain on login page', () => { ... });
  });

  describe('when user is already logged in', () => {
    it('should redirect to dashboard immediately', () => { ... });
  });
});
```

실행 결과:
```
UserAuthentication
  when credentials are valid
    ✓ should return user token
    ✓ should set authentication cookie
    ✓ should redirect to dashboard
  when credentials are invalid
    ✓ should show error message
    ✓ should not set authentication cookie
    ✓ should remain on login page
  when user is already logged in
    ✓ should redirect to dashboard immediately
```

### 팁 5: 경계 조건 테스트

```typescript
describe('calculateAge', () => {
  it('should handle newborn (0 years)', () => {
    expect(calculateAge(new Date())).toBe(0);
  });

  it('should handle birthday today', () => {
    const lastYear = new Date();
    lastYear.setFullYear(lastYear.getFullYear() - 1);
    expect(calculateAge(lastYear)).toBe(1);
  });

  it('should handle day before birthday', () => {
    const lastYear = new Date();
    lastYear.setFullYear(lastYear.getFullYear() - 1);
    lastYear.setDate(lastYear.getDate() + 1); // 내일이 생일
    expect(calculateAge(lastYear)).toBe(0);
  });

  it('should handle very old age (100+)', () => {
    const centuryAgo = new Date();
    centuryAgo.setFullYear(centuryAgo.getFullYear() - 100);
    expect(calculateAge(centuryAgo)).toBe(100);
  });
});
```

### 팁 6: 리팩토링 시 테스트는 변경하지 않기

```typescript
// 🟢 테스트 (변경 없음)
test('should calculate total price with tax', () => {
  const cart = new ShoppingCart();
  cart.addItem({ price: 100 });
  expect(cart.getTotalWithTax()).toBe(110); // 10% 세금
});

// 🔵 리팩토링 전
class ShoppingCart {
  getTotalWithTax(): number {
    let total = 0;
    for (let item of this.items) {
      total += item.price;
    }
    return total * 1.1;
  }
}

// 🔵 리팩토링 후
class ShoppingCart {
  getTotalWithTax(): number {
    const subtotal = this.items.reduce((sum, item) => sum + item.price, 0);
    return this.applyTax(subtotal);
  }

  private applyTax(amount: number): number {
    return amount * 1.1;
  }
}

// ✅ 테스트는 여전히 통과!
```

## 테스트 종류별 가이드

### 단위 테스트 (Unit Tests)

**대상:** 개별 함수, 메서드, 컴포넌트
**목적:** 작은 단위가 올바르게 작동하는지 확인

```typescript
// ✅ 좋은 단위 테스트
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
});
```

### 통합 테스트 (Integration Tests)

**대상:** 여러 모듈의 상호작용
**목적:** 컴포넌트들이 함께 올바르게 작동하는지 확인

```typescript
// ✅ 좋은 통합 테스트
describe('LoginForm Integration', () => {
  it('should login user and redirect to dashboard', async () => {
    render(<LoginForm />);

    // 사용자 입력
    fireEvent.change(screen.getByLabelText('이메일'), {
      target: { value: 'user@test.com' }
    });
    fireEvent.change(screen.getByLabelText('비밀번호'), {
      target: { value: 'password123' }
    });

    // 로그인 버튼 클릭
    fireEvent.click(screen.getByRole('button', { name: '로그인' }));

    // API 호출 및 리다이렉트 확인
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });
});
```

### UI 컴포넌트 테스트

**대상:** React 컴포넌트
**목적:** 사용자가 보고 상호작용하는 것을 확인

```typescript
// ✅ 좋은 UI 컴포넌트 테스트
describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);

    fireEvent.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should show loading spinner when isLoading is true', () => {
    render(<Button isLoading>클릭</Button>);

    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByLabelText('로딩 중')).toBeInTheDocument();
  });
});
```

## 전문가 자료

### 추천 도서

1. **Test Driven Development: By Example** - Kent Beck
   - TDD의 창시자가 쓴 고전

2. **Growing Object-Oriented Software, Guided by Tests** - Steve Freeman, Nat Pryce
   - 실전 TDD 적용법

3. **The Art of Unit Testing** - Roy Osherove
   - 단위 테스트 작성의 모든 것

### 온라인 자료

1. **Kent C. Dodds - Testing JavaScript**
   - https://testingjavascript.com/
   - React 테스트의 바이블

2. **Martin Fowler - Test Driven Development**
   - https://martinfowler.com/bliki/TestDrivenDevelopment.html
   - TDD의 핵심 개념 정리

3. **Jest 공식 문서**
   - https://jestjs.io/
   - Jest 프레임워크 완벽 가이드

4. **React Testing Library 문서**
   - https://testing-library.com/react
   - React 컴포넌트 테스트 가이드

5. **Testing Trophy - Kent C. Dodds**
   - https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications
   - 어떤 테스트를 얼마나 작성할지에 대한 가이드

### 유용한 블로그 포스트

- [Common mistakes with React Testing Library](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Write tests. Not too many. Mostly integration.](https://kentcdodds.com/blog/write-tests)
- [Testing Implementation Details](https://kentcdodds.com/blog/testing-implementation-details)

## 실전 체크리스트

새로운 기능을 개발할 때 이 체크리스트를 사용하세요:

- [ ] **RED**: 실패하는 테스트를 먼저 작성했나요?
- [ ] **RED**: 테스트가 실제로 실패하는 것을 확인했나요?
- [ ] **GREEN**: 테스트를 통과하는 최소한의 코드를 작성했나요?
- [ ] **GREEN**: 모든 테스트가 통과하나요?
- [ ] **REFACTOR**: 코드를 개선할 부분이 있나요?
- [ ] **REFACTOR**: 리팩토링 후에도 테스트가 통과하나요?
- [ ] 테스트 이름이 명확하고 이해하기 쉬운가요?
- [ ] 각 테스트가 독립적으로 실행되나요?
- [ ] 경계 조건을 테스트했나요?
- [ ] 테스트 커버리지가 충분한가요?

## 마무리

TDD는 단순히 테스트를 작성하는 것이 아닙니다. **더 나은 설계**, **더 적은 버그**, **더 빠른 개발**을 위한 방법론입니다.

처음에는 어색하고 느리게 느껴질 수 있지만, 연습하면 자연스러워집니다. 그리고 언젠가는 테스트 없이 코드를 작성하는 것이 더 불편하게 느껴질 것입니다.

**기억하세요:**
- 🔴 RED: 먼저 실패하는 테스트를 작성
- 🟢 GREEN: 최소한의 코드로 테스트 통과
- 🔵 REFACTOR: 코드 개선

Happy Testing! 🎉
