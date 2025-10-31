// 테스트 유틸리티 - 컴포넌트 테스트를 위한 공통 헬퍼 함수들
import React, { ReactElement, ReactNode } from 'react';
import { render, RenderOptions, RenderResult } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserProvider } from './contexts/UserContext';

// 테스트용 QueryClient 생성 (에러 재시도 비활성화)
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: Infinity,
      },
      mutations: {
        retry: false,
      },
    },
    logger: {
      log: console.log,
      warn: console.warn,
      error: () => {}, // 테스트 중 에러 로그 억제
    },
  });

// AllTheProviders: 모든 Context Provider를 포함하는 래퍼 컴포넌트
interface AllTheProvidersProps {
  children: ReactNode;
}

const AllTheProviders: React.FC<AllTheProvidersProps> = ({ children }) => {
  const queryClient = createTestQueryClient();

  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <UserProvider>{children}</UserProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
};

// customRender: React Testing Library의 render를 확장한 커스텀 렌더 함수
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
): RenderResult => {
  return render(ui, { wrapper: AllTheProviders, ...options });
};

// 특정 Provider만 사용하는 렌더 함수들

// Router만 포함
export const renderWithRouter = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
): RenderResult => {
  return render(ui, { wrapper: BrowserRouter, ...options });
};

// React Query만 포함
export const renderWithQuery = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
): RenderResult => {
  const queryClient = createTestQueryClient();
  const Wrapper: React.FC<{ children: ReactNode }> = ({ children }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return render(ui, { wrapper: Wrapper, ...options });
};

// UserContext만 포함
export const renderWithUser = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
): RenderResult => {
  return render(ui, { wrapper: UserProvider, ...options });
};

// 테스트 데이터 생성 헬퍼 함수들

/**
 * Mock 사용자 데이터 생성
 */
export const createMockUser = (overrides = {}) => ({
  name: '테스트 사용자',
  email: 'test@example.com',
  age: 10,
  height: 140,
  weight: 35,
  birthDate: '2014-01-01',
  address: '서울특별시 강남구',
  guardianName: '보호자',
  guardianPhone: '010-1234-5678',
  ...overrides,
});

/**
 * Mock 식사 데이터 생성
 */
export const createMockMeal = (overrides = {}) => ({
  id: '1',
  date: new Date().toISOString(),
  foodName: '김치찌개',
  calories: 450,
  protein: 25,
  carbs: 40,
  fat: 15,
  rating: 5,
  imageUrl: 'https://example.com/meal.jpg',
  ...overrides,
});

/**
 * Mock 영양 데이터 생성
 */
export const createMockNutrition = (overrides = {}) => ({
  date: new Date().toISOString(),
  totalCalories: 1800,
  protein: 60,
  carbs: 250,
  fat: 50,
  vitamins: {
    A: 80,
    C: 90,
    D: 70,
  },
  minerals: {
    calcium: 85,
    iron: 75,
  },
  ...overrides,
});

/**
 * Mock 성장 데이터 생성
 */
export const createMockGrowthData = (overrides = {}) => ({
  date: new Date().toISOString(),
  height: 140,
  weight: 35,
  bmi: 17.9,
  heightPercentile: 50,
  weightPercentile: 50,
  ...overrides,
});

/**
 * 날짜 문자열 생성 헬퍼
 */
export const createDateString = (daysOffset = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

/**
 * localStorage Mock 헬퍼
 */
export const mockLocalStorage = () => {
  const store: { [key: string]: string } = {};

  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      Object.keys(store).forEach((key) => delete store[key]);
    }),
  };
};

/**
 * Wait 유틸리티 (비동기 작업 대기)
 */
export const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 파일 업로드 Mock 헬퍼
 */
export const createMockFile = (
  name = 'test.jpg',
  type = 'image/jpeg',
  size = 1024
): File => {
  const blob = new Blob(['test'], { type });
  return new File([blob], name, { type, lastModified: Date.now() });
};

/**
 * 이벤트 핸들러 Mock 생성
 */
export const createMockHandlers = () => ({
  onClick: jest.fn(),
  onChange: jest.fn(),
  onSubmit: jest.fn(),
  onFocus: jest.fn(),
  onBlur: jest.fn(),
});

// re-export everything from React Testing Library
export * from '@testing-library/react';

// override render method
export { customRender as render };
