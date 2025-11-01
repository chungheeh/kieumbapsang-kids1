/**
 * MSW Integration Tests
 *
 * Task 24: Configure MSW for API Mocking
 * Verify MSW server is properly configured and intercepts API calls
 */

import { server } from '../setupTests';
import { http, HttpResponse } from 'msw';

describe('MSW Integration', () => {
  describe('MSW Server Configuration', () => {
    it('should have MSW server running', () => {
      expect(server).toBeDefined();
      expect(server.listHandlers).toBeDefined();
    });

    it('should have handlers registered', () => {
      const handlers = server.listHandlers();
      expect(handlers.length).toBeGreaterThan(0);
    });
  });

  describe('API Mocking', () => {
    it('should intercept GET requests', async () => {
      const response = await fetch('http://localhost:8000/api/user/test@example.com');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('name');
      expect(data).toHaveProperty('email');
    });

    it('should intercept POST requests', async () => {
      const response = await fetch('http://localhost:8000/api/meals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mealType: '점심',
          foodName: '테스트 식사',
          calories: 500,
          protein: 25,
          carbs: 60,
          fat: 15,
        }),
      });

      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data).toHaveProperty('id');
      expect(data.foodName).toBe('테스트 식사');
    });

    it('should intercept PUT requests', async () => {
      const response = await fetch('http://localhost:8000/api/user/test@example.com', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: '업데이트된 이름',
          age: 12,
        }),
      });

      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data.name).toBe('업데이트된 이름');
      expect(data.age).toBe(12);
    });

    it('should intercept DELETE requests', async () => {
      const response = await fetch('http://localhost:8000/api/meals/meal-1', {
        method: 'DELETE',
      });

      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data.success).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent meal', async () => {
      const response = await fetch('http://localhost:8000/api/meals/non-existent-id');
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error).toBe('Meal not found');
    });

    it('should return 500 error when requested', async () => {
      const response = await fetch('http://localhost:8000/api/error/500');
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe('Internal Server Error');
    });

    it('should return 401 error when requested', async () => {
      const response = await fetch('http://localhost:8000/api/error/401');
      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.error).toBe('Unauthorized');
    });

    it('should return 400 error when requested', async () => {
      const response = await fetch('http://localhost:8000/api/error/400', {
        method: 'POST',
      });
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe('Bad Request');
    });
  });

  describe('Handler Reset', () => {
    it('should reset handlers between tests', async () => {
      // This test uses the default handlers
      const response1 = await fetch('http://localhost:8000/api/user/test@example.com');
      const data1 = await response1.json();

      expect(data1).toHaveProperty('name');
    });

    it('should allow runtime handler override', async () => {
      // Override handler for this test only
      server.use(
        http.get('http://localhost:8000/api/user/:userId', () => {
          return HttpResponse.json({
            name: 'Override User',
            email: 'override@example.com',
            age: 99,
            height: 999,
            weight: 999,
            birthDate: '1999-09-09',
            address: 'Override Address',
          });
        })
      );

      const response = await fetch('http://localhost:8000/api/user/test@example.com');
      const data = await response.json();

      expect(data.name).toBe('Override User');
      expect(data.email).toBe('override@example.com');
    });

    it('should have original handlers restored after override', async () => {
      // After the previous test, handlers should be reset
      const response = await fetch('http://localhost:8000/api/user/test@example.com');
      const data = await response.json();

      // Should NOT have override data
      expect(data.name).not.toBe('Override User');
    });
  });

  describe('Specific API Endpoints', () => {
    it('should mock today meals endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/meals/today');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('meals');
      expect(data).toHaveProperty('total');
      expect(Array.isArray(data.meals)).toBe(true);
    });

    it('should mock nutrition endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/nutrition/today');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('totalCalories');
      expect(data).toHaveProperty('protein');
      expect(data).toHaveProperty('vitamins');
    });

    it('should mock growth data endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/growth/user-123');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('userId');
      expect(data).toHaveProperty('data');
      expect(Array.isArray(data.data)).toBe(true);
    });

    it('should mock BMI calculation endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/calculate/bmi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          height: 140,
          weight: 35,
        }),
      });

      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('bmi');
      expect(data).toHaveProperty('category');
      expect(typeof data.bmi).toBe('number');
    });

    it('should mock tips endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/tips');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('tips');
      expect(Array.isArray(data.tips)).toBe(true);
      expect(data.tips.length).toBeGreaterThan(0);
    });

    it('should mock random tip endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/tips/random');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('title');
      expect(data).toHaveProperty('emoji');
    });

    it('should mock store search endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/stores/search?query=test');
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('stores');
      expect(data).toHaveProperty('total');
      expect(Array.isArray(data.stores)).toBe(true);
    });

    it('should mock auth endpoint', async () => {
      const response = await fetch('http://localhost:8000/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          credential: 'test-credential',
        }),
      });

      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('user');
      expect(data).toHaveProperty('token');
      expect(data).toHaveProperty('expiresIn');
    });
  });

  describe('MSW Lifecycle', () => {
    it('should not make real network requests', async () => {
      // All requests should be intercepted by MSW
      // No actual network call should be made
      const response = await fetch('http://localhost:8000/api/user/test@example.com');

      expect(response.ok).toBe(true);
      // If this was a real network request, it would likely fail
    });

    it('should handle query parameters', async () => {
      const response = await fetch(
        'http://localhost:8000/api/meals?startDate=2024-01-01&endDate=2024-01-31'
      );
      const data = await response.json();

      expect(response.ok).toBe(true);
      expect(data).toHaveProperty('meals');
      expect(data).toHaveProperty('startDate');
      expect(data).toHaveProperty('endDate');
    });
  });
});
