# TDD 워크숍 가이드

## 워크숍 개요

**목적:** 팀원들이 TDD (Test-Driven Development) 워크플로우를 이해하고 실전에 적용할 수 있도록 교육

**시간:** 2-3시간

**대상:** 모든 개발자 (신입/경력 무관)

**준비물:**
- 개발 환경 (Node.js, npm, Jest 설치)
- 프로젝트 클론
- TDD_GUIDE.md 숙지

## 워크숍 일정

### Part 1: TDD 소개 (30분)

#### 1. TDD란 무엇인가?

**핵심 메시지:**
- 테스트를 먼저 작성하고, 그 테스트를 통과시키는 코드를 작성
- RED-GREEN-REFACTOR 사이클
- 더 나은 설계, 적은 버그, 빠른 개발

**토론 질문:**
> "지금까지 테스트를 언제 작성했나요? (코드 전? 후?)"
> "테스트 없이 리팩토링할 때 어떤 느낌이 들었나요?"

#### 2. 왜 TDD인가?

**장점:**
1. **버그 조기 발견**: 코드 작성 직후 문제 발견
2. **리팩토링 자신감**: 테스트가 안전망 역할
3. **더 나은 설계**: 테스트 가능한 코드 = 좋은 설계
4. **문서화**: 테스트가 사용 예제
5. **빠른 피드백**: 컴파일-실행 대신 테스트 실행

**실제 사례 공유:**
```
"최근 UserContext를 리팩토링할 때, 16개의 테스트가 있어서
안심하고 코드를 변경할 수 있었습니다.
테스트가 없었다면 모든 페이지를 수동으로 확인해야 했을 것입니다."
```

#### 3. RED-GREEN-REFACTOR 사이클

**칠판/화이트보드에 그림:**

```
   🔴 RED
   실패하는 테스트 작성
   ↓
   🟢 GREEN
   최소한의 코드로 통과
   ↓
   🔵 REFACTOR
   코드 개선
   ↓
   ← 반복
```

### Part 2: 라이브 코딩 데모 (45분)

#### 데모 1: 간단한 함수 (15분)

**과제:** 전화번호 포맷팅 함수 작성

```typescript
// 목표: "01012345678" → "010-1234-5678"
```

**🔴 RED 단계 (5분)**

발표자: "먼저 테스트를 작성하겠습니다. 어떤 테스트를 작성하면 좋을까요?"

청중: "빈 문자열, 숫자만, 하이픈 포함 등..."

```typescript
// src/lib/__tests__/phone.test.ts
describe('formatPhoneNumber', () => {
  it('should format 11-digit phone number', () => {
    const result = formatPhoneNumber('01012345678');
    expect(result).toBe('010-1234-5678');
  });
});
```

발표자: "이제 테스트를 실행해보겠습니다."

```bash
npm test -- phone.test.ts
```

발표자: "당연히 실패합니다. 함수가 없으니까요. 이것이 RED 단계입니다."

**🟢 GREEN 단계 (5분)**

발표자: "이제 테스트를 통과시키는 최소한의 코드를 작성합니다."

```typescript
// src/lib/phone.ts
export function formatPhoneNumber(phone: string): string {
  return '010-1234-5678'; // 하드코딩!
}
```

발표자: "테스트를 다시 실행하면... 통과합니다! 하지만 이건 너무 간단하죠."

**더 많은 테스트 추가:**

```typescript
it('should format different phone numbers', () => {
  expect(formatPhoneNumber('01098765432')).toBe('010-9876-5432');
});
```

발표자: "이제 실패합니다. 일반화가 필요합니다."

```typescript
export function formatPhoneNumber(phone: string): string {
  const part1 = phone.slice(0, 3);
  const part2 = phone.slice(3, 7);
  const part3 = phone.slice(7, 11);
  return `${part1}-${part2}-${part3}`;
}
```

**🔵 REFACTOR 단계 (5분)**

발표자: "코드가 작동하지만, 더 읽기 쉽게 만들 수 있습니다."

```typescript
export function formatPhoneNumber(phone: string): string {
  if (phone.length !== 11) {
    throw new Error('Phone number must be 11 digits');
  }

  const parts = [
    phone.slice(0, 3),
    phone.slice(3, 7),
    phone.slice(7, 11)
  ];

  return parts.join('-');
}
```

발표자: "테스트를 다시 실행하면... 여전히 통과! 이것이 REFACTOR 단계입니다."

**추가 테스트 (엣지 케이스):**

```typescript
it('should throw error for invalid length', () => {
  expect(() => formatPhoneNumber('123')).toThrow('Phone number must be 11 digits');
});

it('should handle already formatted number', () => {
  expect(formatPhoneNumber('010-1234-5678').replace(/-/g, '')).toBe('01012345678');
  // 또는 입력을 정규화하는 로직 추가
});
```

#### 데모 2: React 컴포넌트 (30분)

**과제:** BMI 계산기 컴포넌트

**🔴 RED 단계**

```typescript
// src/components/__tests__/BMICalculator.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { BMICalculator } from '../BMICalculator';

describe('BMICalculator', () => {
  it('should calculate BMI when height and weight are entered', () => {
    render(<BMICalculator />);

    // 키와 몸무게 입력
    const heightInput = screen.getByLabelText('키 (cm)');
    const weightInput = screen.getByLabelText('몸무게 (kg)');

    fireEvent.change(heightInput, { target: { value: '175' } });
    fireEvent.change(weightInput, { target: { value: '70' } });

    // 계산 버튼 클릭
    fireEvent.click(screen.getByRole('button', { name: '계산' }));

    // BMI 결과 확인
    expect(screen.getByText(/22.86/i)).toBeInTheDocument();
  });
});
```

발표자: "테스트 실행... 당연히 실패합니다!"

**🟢 GREEN 단계**

```typescript
// src/components/BMICalculator.tsx
import React, { useState } from 'react';

export const BMICalculator: React.FC = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBMI] = useState<number | null>(null);

  const calculateBMI = () => {
    const heightInMeters = parseFloat(height) / 100;
    const weightInKg = parseFloat(weight);
    const result = weightInKg / (heightInMeters * heightInMeters);
    setBMI(result);
  };

  return (
    <div>
      <label>
        키 (cm)
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </label>
      <label>
        몸무게 (kg)
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </label>
      <button onClick={calculateBMI}>계산</button>
      {bmi && <p>BMI: {bmi.toFixed(2)}</p>}
    </div>
  );
};
```

발표자: "테스트 실행... 통과합니다!"

**더 많은 테스트 추가:**

```typescript
it('should show underweight message for BMI < 18.5', () => {
  render(<BMICalculator />);

  fireEvent.change(screen.getByLabelText('키 (cm)'), { target: { value: '175' } });
  fireEvent.change(screen.getByLabelText('몸무게 (kg)'), { target: { value: '50' } });
  fireEvent.click(screen.getByRole('button', { name: '계산' }));

  expect(screen.getByText(/저체중/i)).toBeInTheDocument();
});

it('should show normal weight message for BMI 18.5-24.9', () => {
  render(<BMICalculator />);

  fireEvent.change(screen.getByLabelText('키 (cm)'), { target: { value: '175' } });
  fireEvent.change(screen.getByLabelText('몸무게 (kg)'), { target: { value: '70' } });
  fireEvent.click(screen.getByRole('button', { name: '계산' }));

  expect(screen.getByText(/정상/i)).toBeInTheDocument();
});
```

**🔵 REFACTOR 단계**

```typescript
// BMI 계산 로직을 별도 함수로 분리
function calculateBMIValue(heightInCm: number, weightInKg: number): number {
  const heightInMeters = heightInCm / 100;
  return weightInKg / (heightInMeters * heightInMeters);
}

function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return '저체중';
  if (bmi < 25) return '정상';
  if (bmi < 30) return '과체중';
  return '비만';
}

export const BMICalculator: React.FC = () => {
  // ... (컴포넌트 코드에서 함수 사용)
};
```

### Part 3: 실습 세션 (60분)

#### 실습 과제 1: 비밀번호 유효성 검사 (20분)

**요구사항:**
- 최소 8자 이상
- 대문자 1개 이상
- 소문자 1개 이상
- 숫자 1개 이상
- 특수문자 1개 이상

**가이드:**

1. **🔴 RED**: 첫 번째 테스트 작성
```typescript
test('should reject password shorter than 8 characters', () => {
  expect(validatePassword('Abc123!')).toBe(false);
});
```

2. **🟢 GREEN**: 통과시키기
```typescript
function validatePassword(password: string): boolean {
  return password.length >= 8;
}
```

3. **🔴 RED**: 다음 테스트 추가
```typescript
test('should require at least one uppercase letter', () => {
  expect(validatePassword('abcd1234!')).toBe(false);
  expect(validatePassword('Abcd1234!')).toBe(true);
});
```

4. **반복...**

#### 실습 과제 2: 장바구니 컴포넌트 (40분)

**요구사항:**
- 상품 추가
- 상품 제거
- 수량 변경
- 총액 계산

**힌트:**

```typescript
describe('ShoppingCart', () => {
  it('should add item to cart', () => {
    render(<ShoppingCart />);
    // ... 테스트 작성
  });

  it('should remove item from cart', () => {
    // ...
  });

  it('should update item quantity', () => {
    // ...
  });

  it('should calculate total price', () => {
    // ...
  });
});
```

**발표자가 돌아다니며 도움 제공**

### Part 4: 프로젝트 규칙 및 도구 소개 (30분)

#### 1. CONTRIBUTING.md 리뷰 (10분)

발표자: "우리 프로젝트의 TDD 가이드를 함께 읽어봅시다."

**주요 섹션:**
- RED-GREEN-REFACTOR 사이클
- 테스트 작성 원칙
- 코드 스타일
- PR 프로세스

#### 2. PR Template 소개 (5분)

발표자: "PR을 생성할 때 이 체크리스트가 나타납니다."

**데모:**
```markdown
## 🔴🟢🔵 TDD 준수 확인

- [ ] RED: 실패하는 테스트를 먼저 작성했습니다
- [ ] GREEN: 테스트를 통과하는 최소한의 코드를 작성했습니다
- [ ] REFACTOR: 코드를 리팩토링하고 테스트가 여전히 통과하는지 확인했습니다
```

#### 3. GitHub Action 시연 (10분)

**시나리오 1: 테스트 없이 PR 생성**

발표자: "소스 코드만 변경하고 PR을 만들어봅시다."

```bash
# 새 브랜치 생성
git checkout -b test/no-tests

# 소스 코드만 수정
echo "export const test = () => 'test';" >> src/lib/test.ts
git add src/lib/test.ts
git commit -m "Add test function"
git push

# PR 생성
gh pr create --title "Test without tests" --body "Testing GitHub Action"
```

발표자: "GitHub Action이 실행되고... 실패합니다! 경고 코멘트도 달립니다."

**시나리오 2: 테스트 포함 PR 생성**

```bash
# 테스트 추가
echo "test('should work', () => { expect(true).toBe(true); });" >> src/lib/__tests__/test.test.ts
git add src/lib/__tests__/test.test.ts
git commit -m "Add test"
git push

# PR 업데이트
```

발표자: "이제 통과합니다! 성공 메시지도 나타납니다."

#### 4. 질문 및 토론 (5분)

**예상 질문:**

Q: "레거시 코드는 어떻게 하나요?"
A: "새로운 기능만 TDD로 작성하고, 기존 코드를 수정할 때 조금씩 테스트를 추가합니다."

Q: "시간이 더 걸리지 않나요?"
A: "초기에는 조금 더 걸리지만, 버그 수정 시간이 줄어들어 전체적으로는 더 빠릅니다."

Q: "100% 커버리지를 목표로 해야 하나요?"
A: "핵심 비즈니스 로직은 100%, 전체는 70% 이상을 목표로 합니다."

### Part 5: Q&A 및 마무리 (15분)

#### 워크숍 요약

1. **TDD란?** 테스트를 먼저 작성하는 개발 방법론
2. **핵심 사이클:** 🔴 RED → 🟢 GREEN → 🔵 REFACTOR
3. **장점:** 적은 버그, 리팩토링 자신감, 더 나은 설계
4. **프로젝트 규칙:** CONTRIBUTING.md, PR 템플릿, GitHub Action

#### 다음 단계

**이번 주:**
- [ ] TDD_GUIDE.md 완독
- [ ] 실습 과제 완성
- [ ] 다음 작업에 TDD 적용

**이번 달:**
- [ ] 모든 새 기능을 TDD로 개발
- [ ] 테스트 커버리지 70% 달성
- [ ] 팀원들과 TDD 경험 공유

**장기:**
- [ ] TDD가 자연스러워질 때까지 연습
- [ ] 레거시 코드에 테스트 추가
- [ ] 테스트 주도 설계 (TDD) 마스터

## 실습 자료

### 실습 1 해답: 비밀번호 유효성 검사

<details>
<summary>정답 보기 (클릭)</summary>

```typescript
// src/lib/__tests__/password.test.ts
describe('validatePassword', () => {
  it('should reject password shorter than 8 characters', () => {
    expect(validatePassword('Abc123!')).toBe(false);
  });

  it('should require at least one uppercase letter', () => {
    expect(validatePassword('abcd1234!')).toBe(false);
    expect(validatePassword('Abcd1234!')).toBe(true);
  });

  it('should require at least one lowercase letter', () => {
    expect(validatePassword('ABCD1234!')).toBe(false);
    expect(validatePassword('Abcd1234!')).toBe(true);
  });

  it('should require at least one number', () => {
    expect(validatePassword('Abcdefgh!')).toBe(false);
    expect(validatePassword('Abcd1234!')).toBe(true);
  });

  it('should require at least one special character', () => {
    expect(validatePassword('Abcd1234')).toBe(false);
    expect(validatePassword('Abcd1234!')).toBe(true);
  });

  it('should accept valid password', () => {
    expect(validatePassword('MyP@ssw0rd')).toBe(true);
  });
});

// src/lib/password.ts
export function validatePassword(password: string): boolean {
  if (password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[!@#$%^&*]/.test(password)) return false;
  return true;
}
```

</details>

### 실습 2 해답: 장바구니 컴포넌트

<details>
<summary>정답 보기 (클릭)</summary>

```typescript
// src/components/__tests__/ShoppingCart.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ShoppingCart } from '../ShoppingCart';

describe('ShoppingCart', () => {
  it('should start with empty cart', () => {
    render(<ShoppingCart />);
    expect(screen.getByText('장바구니가 비어있습니다')).toBeInTheDocument();
  });

  it('should add item to cart', () => {
    render(<ShoppingCart />);

    fireEvent.click(screen.getByRole('button', { name: '사과 추가' }));

    expect(screen.getByText('사과')).toBeInTheDocument();
    expect(screen.getByText('1,000원')).toBeInTheDocument();
  });

  it('should remove item from cart', () => {
    render(<ShoppingCart />);

    fireEvent.click(screen.getByRole('button', { name: '사과 추가' }));
    fireEvent.click(screen.getByRole('button', { name: '제거' }));

    expect(screen.getByText('장바구니가 비어있습니다')).toBeInTheDocument();
  });

  it('should update item quantity', () => {
    render(<ShoppingCart />);

    fireEvent.click(screen.getByRole('button', { name: '사과 추가' }));
    fireEvent.click(screen.getByRole('button', { name: '+' }));

    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('should calculate total price', () => {
    render(<ShoppingCart />);

    fireEvent.click(screen.getByRole('button', { name: '사과 추가' }));
    fireEvent.click(screen.getByRole('button', { name: '+' }));

    expect(screen.getByText('총액: 2,000원')).toBeInTheDocument();
  });
});

// src/components/ShoppingCart.tsx
import React, { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export const ShoppingCart: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, 'quantity'>) => {
    const existing = items.find(i => i.id === item.id);
    if (existing) {
      updateQuantity(item.id, existing.quantity + 1);
    } else {
      setItems([...items, { ...item, quantity: 1 }]);
    }
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>장바구니</h2>
      {items.length === 0 ? (
        <p>장바구니가 비어있습니다</p>
      ) : (
        <>
          <ul>
            {items.map(item => (
              <li key={item.id}>
                {item.name} - {item.price.toLocaleString()}원 x {item.quantity}
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <button onClick={() => removeItem(item.id)}>제거</button>
              </li>
            ))}
          </ul>
          <p>총액: {total.toLocaleString()}원</p>
        </>
      )}
      <button onClick={() => addItem({ id: 1, name: '사과', price: 1000 })}>
        사과 추가
      </button>
    </div>
  );
};
```

</details>

## 후속 조치

### 워크숍 후 설문

```markdown
# TDD 워크숍 설문

1. TDD의 RED-GREEN-REFACTOR 사이클을 설명해 주세요.

2. 테스트를 먼저 작성하는 이유는 무엇인가요?

3. 실습 과제를 완료하는 데 어려움이 있었나요?

4. 다음 작업에 TDD를 적용할 자신이 있나요?

5. 추가로 배우고 싶은 내용이 있나요?
```

### 1주일 후 팔로업

- PR 리뷰를 통해 TDD 적용 여부 확인
- 어려운 점 공유 세션 (30분)
- 베스트 프랙티스 공유

### 1개월 후 회고

- 테스트 커버리지 확인
- TDD 도입 효과 분석 (버그 감소, 개발 속도 등)
- 프로세스 개선 사항 논의

## 추가 자료

### 추천 영상

- [Test-Driven Development - Fun TDD Introduction with JavaScript](https://www.youtube.com/watch?v=Jv2uxzhPFl4)
- [Kent C. Dodds - Testing JavaScript](https://testingjavascript.com/)

### 추천 도서

- **Test Driven Development: By Example** - Kent Beck
- **Growing Object-Oriented Software, Guided by Tests** - Steve Freeman

### 온라인 코스

- [Testing JavaScript with Jest](https://jestjs.io/docs/tutorial-react)
- [React Testing Library Course](https://testing-library.com/docs/react-testing-library/intro/)

## 결론

TDD는 단순한 테스트 작성 기법이 아니라, **더 나은 소프트웨어를 만드는 방법론**입니다.

처음에는 어색하고 느리게 느껴질 수 있지만, 연습하면 자연스러워집니다.

**오늘부터 시작하세요:**
- 다음 작업에 TDD 적용
- 작은 단위로 시작 (간단한 함수부터)
- 팀원들과 경험 공유

**기억하세요:**
- 🔴 RED: 실패하는 테스트를 먼저
- 🟢 GREEN: 최소한의 코드로 통과
- 🔵 REFACTOR: 코드 개선

Happy Testing! 🎉
