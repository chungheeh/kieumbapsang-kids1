# Test Directory Structure

This document outlines the standardized test directory structure for the Nurture (키움밥상) project.

## Overview

All test files are organized in `__tests__` directories co-located with their source files. This follows the convention recommended by Jest and React Testing Library for easy navigation and maintenance.

## Directory Structure

```
src/
├── __tests__/                    # Global test utilities and setup verification
│   ├── test-utils.test.tsx
│   └── setupTests.verification.test.ts
│
├── components/                   # Shared UI components
│   ├── __tests__/               # Component tests
│   │   ├── ChildBottomNav.test.tsx
│   │   ├── ChildHeader.test.tsx
│   │   └── ...
│   └── ui/                      # Reusable UI components
│       └── __tests__/           # UI component tests
│           └── .gitkeep
│
├── contexts/                    # React Context providers
│   └── __tests__/              # Context tests
│       └── .gitkeep
│
├── features/                   # Feature modules
│   ├── auth/
│   │   ├── __tests__/         # Auth feature tests
│   │   │   └── .gitkeep
│   │   └── components/
│   │       └── __tests__/     # Auth component tests
│   │           └── .gitkeep
│   │
│   ├── dashboard/
│   │   └── components/
│   │       └── __tests__/     # Dashboard component tests
│   │           └── .gitkeep
│   │
│   ├── meals/
│   │   ├── __tests__/         # Meals feature tests
│   │   │   └── .gitkeep
│   │   ├── components/
│   │   │   └── __tests__/     # Meals component tests
│   │   │       └── .gitkeep
│   │   └── hooks/
│   │       └── __tests__/     # Meals hooks tests
│   │           └── .gitkeep
│   │
│   └── mypage/
│       └── components/
│           └── __tests__/     # MyPage component tests
│               └── .gitkeep
│
├── hooks/                      # Custom React hooks
│   └── __tests__/             # Hooks tests
│       └── .gitkeep
│
├── lib/                       # Utility functions
│   └── __tests__/            # Utility tests
│       └── .gitkeep
│
├── pages/                    # Page components
│   └── __tests__/           # Page tests
│       ├── GrowthPage.test.tsx
│       ├── HomePage.test.tsx
│       └── ...
│
└── stores/                  # State management stores
    └── __tests__/          # Store tests
        └── useModeStore.test.ts
```

## Naming Conventions

### Test Files
- Component tests: `ComponentName.test.tsx`
- Hook tests: `useHookName.test.ts`
- Utility tests: `utilityName.test.ts`
- Integration tests: `feature.integration.test.tsx`

### Test Descriptions
- Use descriptive names in English or Korean
- Follow the pattern: `describe('ComponentName', () => { ... })`
- Use `it('should...')` or `it('...해야 한다')` for individual tests

## Test File Template

### Component Test Template

```tsx
/**
 * ComponentName Test
 *
 * Brief description of what this component does
 */

import { render, screen } from '@/test-utils';
import { ComponentName } from '../ComponentName';

describe('ComponentName', () => {
  describe('Rendering', () => {
    it('should render correctly', () => {
      render(<ComponentName />);
      expect(screen.getByRole('...')).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('should handle click events', async () => {
      const { user } = render(<ComponentName />);
      // Test implementation
    });
  });

  describe('Accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<ComponentName />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
```

### Hook Test Template

```ts
/**
 * useHookName Test
 *
 * Brief description of what this hook does
 */

import { renderHook, act } from '@testing-library/react';
import { useHookName } from '../useHookName';

describe('useHookName', () => {
  it('should initialize with default values', () => {
    const { result } = renderHook(() => useHookName());
    expect(result.current).toBeDefined();
  });

  it('should update state correctly', () => {
    const { result } = renderHook(() => useHookName());
    act(() => {
      // Trigger state update
    });
    expect(result.current).toEqual(/* expected value */);
  });
});
```

## Best Practices

1. **Co-location**: Keep tests close to the code they test
2. **Descriptive Names**: Use clear, descriptive test names
3. **AAA Pattern**: Arrange, Act, Assert
4. **Test Utilities**: Use custom render from `@/test-utils` for consistent setup
5. **Mock Data**: Use helpers from `test-utils.tsx` for generating mock data
6. **Accessibility**: Include accessibility tests for all components
7. **Coverage**: Aim for >80% coverage for all code

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- ComponentName.test.tsx

# Run tests for specific directory
npm test -- src/features/meals
```

## Related Files

- `jest.config.js` - Jest configuration
- `src/setupTests.ts` - Global test setup and mocks
- `src/test-utils.tsx` - Custom render functions and test utilities

## References

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
