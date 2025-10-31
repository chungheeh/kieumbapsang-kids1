/**
 * Test Utilities Verification Tests
 *
 * Task 20: Implement Test Utilities
 * Verify all helper functions in test-utils.tsx work correctly
 */

import {
  render,
  screen,
  renderWithRouter,
  renderWithQuery,
  renderWithUser,
  createMockUser,
  createMockMeal,
  createMockNutrition,
  createMockGrowthData,
  createDateString,
  mockLocalStorage,
  wait,
  createMockFile,
  createMockHandlers,
} from '../test-utils';
import React from 'react';
import { useUser } from '../contexts/UserContext';

const TestComponent: React.FC<{ text: string }> = ({ text }) => {
  return <div data-testid="test-component">{text}</div>;
};

const UserTestComponent: React.FC = () => {
  const { userInfo } = useUser();
  return (
    <div>
      <div data-testid="user-name">{userInfo.name}</div>
      <div data-testid="user-email">{userInfo.email}</div>
    </div>
  );
};

describe('Test Utilities', () => {
  describe('Custom Render Functions', () => {
    it('should render with all providers using customRender', () => {
      render(<TestComponent text="Hello Test" />);
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
      expect(screen.getByText('Hello Test')).toBeInTheDocument();
    });

    it('should render with Router provider', () => {
      renderWithRouter(<TestComponent text="Router Test" />);
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });

    it('should render with React Query provider', () => {
      renderWithQuery(<TestComponent text="Query Test" />);
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });

    it('should render with UserContext provider', () => {
      renderWithUser(<UserTestComponent />);
      expect(screen.getByTestId('user-name')).toHaveTextContent('');
      expect(screen.getByTestId('user-email')).toHaveTextContent('');
    });
  });

  describe('Mock Data Generators', () => {
    describe('createMockUser', () => {
      it('should create default user data', () => {
        const user = createMockUser();
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email', 'test@example.com');
        expect(user).toHaveProperty('age', 10);
        expect(user).toHaveProperty('height', 140);
        expect(user).toHaveProperty('weight', 35);
        expect(user).toHaveProperty('birthDate', '2014-01-01');
        expect(user.name).toBeTruthy();
      });

      it('should override specific fields', () => {
        const user = createMockUser({ name: 'John', age: 12 });
        expect(user.name).toBe('John');
        expect(user.age).toBe(12);
        expect(user.email).toBe('test@example.com');
      });
    });

    describe('createMockMeal', () => {
      it('should create default meal data', () => {
        const meal = createMockMeal();
        expect(meal).toHaveProperty('id');
        expect(meal).toHaveProperty('date');
        expect(meal).toHaveProperty('foodName');
        expect(meal).toHaveProperty('calories', 450);
        expect(meal).toHaveProperty('protein', 25);
        expect(meal.foodName).toBeTruthy();
      });

      it('should override specific fields', () => {
        const meal = createMockMeal({ foodName: 'Soup', calories: 350 });
        expect(meal.foodName).toBe('Soup');
        expect(meal.calories).toBe(350);
      });
    });

    describe('createMockNutrition', () => {
      it('should create default nutrition data', () => {
        const nutrition = createMockNutrition();
        expect(nutrition).toHaveProperty('totalCalories', 1800);
        expect(nutrition).toHaveProperty('protein', 60);
        expect(nutrition).toHaveProperty('vitamins');
      });

      it('should override specific fields', () => {
        const nutrition = createMockNutrition({ totalCalories: 2000 });
        expect(nutrition.totalCalories).toBe(2000);
      });
    });

    describe('createMockGrowthData', () => {
      it('should create default growth data', () => {
        const growth = createMockGrowthData();
        expect(growth).toHaveProperty('height', 140);
        expect(growth).toHaveProperty('weight', 35);
        expect(growth).toHaveProperty('bmi', 17.9);
      });

      it('should override specific fields', () => {
        const growth = createMockGrowthData({ height: 150, weight: 40 });
        expect(growth.height).toBe(150);
        expect(growth.weight).toBe(40);
      });
    });
  });

  describe('Utility Helpers', () => {
    describe('createDateString', () => {
      it('should create today date string', () => {
        const today = createDateString();
        const expected = new Date().toISOString().split('T')[0];
        expect(today).toBe(expected);
      });

      it('should create past/future dates with offset', () => {
        const yesterday = createDateString(-1);
        const tomorrow = createDateString(1);
        expect(yesterday).toBeTruthy();
        expect(tomorrow).toBeTruthy();
      });
    });

    describe('mockLocalStorage', () => {
      it('should create localStorage mock', () => {
        const storage = mockLocalStorage();
        expect(storage.getItem).toBeDefined();
        expect(storage.setItem).toBeDefined();
        expect(storage.removeItem).toBeDefined();
        expect(storage.clear).toBeDefined();
      });

      it('should work with setItem and getItem', () => {
        const storage = mockLocalStorage();
        storage.setItem('key', 'value');
        expect(storage.getItem('key')).toBe('value');
      });

      it('should work with removeItem', () => {
        const storage = mockLocalStorage();
        storage.setItem('key', 'value');
        storage.removeItem('key');
        expect(storage.getItem('key')).toBeNull();
      });

      it('should clear all items', () => {
        const storage = mockLocalStorage();
        storage.setItem('key1', 'value1');
        storage.setItem('key2', 'value2');
        storage.clear();
        expect(storage.getItem('key1')).toBeNull();
        expect(storage.getItem('key2')).toBeNull();
      });
    });

    describe('wait', () => {
      it('should wait for specified time', async () => {
        const start = Date.now();
        await wait(100);
        const end = Date.now();
        expect(end - start).toBeGreaterThanOrEqual(100);
      });
    });

    describe('createMockFile', () => {
      it('should create default file object', () => {
        const file = createMockFile();
        expect(file).toBeInstanceOf(File);
        expect(file.name).toBe('test.jpg');
        expect(file.type).toBe('image/jpeg');
      });

      it('should create file with custom properties', () => {
        const file = createMockFile('custom.png', 'image/png', 2048);
        expect(file.name).toBe('custom.png');
        expect(file.type).toBe('image/png');
      });
    });

    describe('createMockHandlers', () => {
      it('should create event handler mocks', () => {
        const handlers = createMockHandlers();
        expect(handlers.onClick).toBeDefined();
        expect(handlers.onChange).toBeDefined();
        expect(handlers.onSubmit).toBeDefined();
        expect(handlers.onFocus).toBeDefined();
        expect(handlers.onBlur).toBeDefined();
      });

      it('should have jest.fn() for all handlers', () => {
        const handlers = createMockHandlers();
        expect(jest.isMockFunction(handlers.onClick)).toBe(true);
        expect(jest.isMockFunction(handlers.onChange)).toBe(true);
      });

      it('should be callable', () => {
        const handlers = createMockHandlers();
        handlers.onClick();
        handlers.onChange('test');
        expect(handlers.onClick).toHaveBeenCalledTimes(1);
        expect(handlers.onChange).toHaveBeenCalledWith('test');
      });
    });
  });
});
