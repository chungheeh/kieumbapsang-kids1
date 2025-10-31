// MSW API Mocking Handlers
import { http, HttpResponse } from 'msw';
import { defaultUser, mockUsers } from './userData';
import { todayMeals, weekMeals, balancedMeal } from './mealData';
import {
  todayNutrition,
  weekNutrition,
  balancedNutritionAnalysis,
} from './nutritionData';

// API Base URL (환경변수 또는 기본값 사용)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

/**
 * MSW REST API Handlers
 */
export const handlers = [
  // 사용자 정보 조회
  http.get(`${API_BASE_URL}/api/user/:userId`, ({ params }) => {
    const { userId } = params;
    const user = mockUsers.find((u) => u.email === userId) || defaultUser;
    return HttpResponse.json(user);
  }),

  // 사용자 정보 업데이트
  http.put(`${API_BASE_URL}/api/user/:userId`, async ({ request, params }) => {
    const { userId } = params;
    const body = await request.json();

    return HttpResponse.json({
      ...defaultUser,
      ...body,
      email: userId as string,
    });
  }),

  // 오늘의 식사 목록 조회
  http.get(`${API_BASE_URL}/api/meals/today`, () => {
    return HttpResponse.json({
      meals: todayMeals,
      total: todayMeals.length,
    });
  }),

  // 날짜별 식사 목록 조회
  http.get(`${API_BASE_URL}/api/meals`, ({ request }) => {
    const url = new URL(request.url);
    const startDate = url.searchParams.get('startDate');
    const endDate = url.searchParams.get('endDate');

    // 날짜 필터링 로직 (간단화)
    const meals = weekMeals;

    return HttpResponse.json({
      meals,
      total: meals.length,
      startDate,
      endDate,
    });
  }),

  // 특정 식사 조회
  http.get(`${API_BASE_URL}/api/meals/:mealId`, ({ params }) => {
    const { mealId } = params;
    const meal = [...todayMeals, ...weekMeals].find((m) => m.id === mealId);

    if (!meal) {
      return HttpResponse.json(
        { error: 'Meal not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json(meal);
  }),

  // 식사 추가
  http.post(`${API_BASE_URL}/api/meals`, async ({ request }) => {
    const body = await request.json() as any;

    const newMeal = {
      id: `meal-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      ...body,
    };

    return HttpResponse.json(newMeal, { status: 201 });
  }),

  // 식사 업데이트
  http.put(`${API_BASE_URL}/api/meals/:mealId`, async ({ request, params }) => {
    const { mealId } = params;
    const body = await request.json() as any;

    const meal = [...todayMeals, ...weekMeals].find((m) => m.id === mealId);

    if (!meal) {
      return HttpResponse.json(
        { error: 'Meal not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      ...meal,
      ...body,
    });
  }),

  // 식사 삭제
  http.delete(`${API_BASE_URL}/api/meals/:mealId`, ({ params }) => {
    const { mealId } = params;

    return HttpResponse.json(
      { success: true, message: 'Meal deleted' },
      { status: 200 }
    );
  }),

  // 오늘의 영양 정보 조회
  http.get(`${API_BASE_URL}/api/nutrition/today`, () => {
    return HttpResponse.json(todayNutrition);
  }),

  // 기간별 영양 정보 조회
  http.get(`${API_BASE_URL}/api/nutrition`, ({ request }) => {
    const url = new URL(request.url);
    const startDate = url.searchParams.get('startDate');
    const endDate = url.searchParams.get('endDate');

    return HttpResponse.json({
      data: weekNutrition,
      startDate,
      endDate,
    });
  }),

  // 영양 분석 조회
  http.get(`${API_BASE_URL}/api/nutrition/analysis/:userId`, ({ params }) => {
    const { userId } = params;

    return HttpResponse.json(balancedNutritionAnalysis);
  }),

  // 성장 데이터 조회
  http.get(`${API_BASE_URL}/api/growth/:userId`, ({ params }) => {
    const { userId } = params;

    return HttpResponse.json({
      userId,
      data: [
        {
          date: new Date(Date.now() - 2592000000).toISOString().split('T')[0], // 30일 전
          height: 138,
          weight: 33,
          bmi: 17.3,
        },
        {
          date: new Date().toISOString().split('T')[0], // 오늘
          height: 140,
          weight: 35,
          bmi: 17.9,
        },
      ],
    });
  }),

  // BMI 계산
  http.post(`${API_BASE_URL}/api/calculate/bmi`, async ({ request }) => {
    const body = await request.json() as any;
    const { height, weight } = body;

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    return HttpResponse.json({
      bmi: Math.round(bmi * 10) / 10,
      category: bmi < 18.5 ? '저체중' : bmi < 25 ? '정상' : '과체중',
    });
  }),

  // Google OAuth 로그인 (Mock)
  http.post(`${API_BASE_URL}/api/auth/google`, async ({ request }) => {
    const body = await request.json() as any;
    const { credential } = body;

    return HttpResponse.json({
      user: defaultUser,
      token: 'mock-jwt-token',
      expiresIn: 3600,
    });
  }),

  // 로그아웃
  http.post(`${API_BASE_URL}/api/auth/logout`, () => {
    return HttpResponse.json({ success: true });
  }),

  // 이미지 업로드 (Mock)
  http.post(`${API_BASE_URL}/api/upload/image`, async ({ request }) => {
    // FormData 처리
    return HttpResponse.json({
      imageUrl: 'https://example.com/uploaded-image.jpg',
      filename: 'meal-image.jpg',
    });
  }),

  // 음식 인식 (AI Mock)
  http.post(`${API_BASE_URL}/api/ai/recognize-food`, async ({ request }) => {
    const body = await request.json() as any;

    return HttpResponse.json({
      foodName: '김치찌개',
      confidence: 0.92,
      nutrition: {
        calories: 450,
        protein: 25,
        carbs: 40,
        fat: 15,
      },
    });
  }),

  // 건강 팁 조회
  http.get(`${API_BASE_URL}/api/tips`, () => {
    return HttpResponse.json({
      tips: [
        {
          id: '1',
          title: '물을 충분히 마셔요!',
          content: '하루에 6~8잔의 물을 마시는 것이 좋아요.',
          emoji: '💧',
        },
        {
          id: '2',
          title: '매일 과일을 먹어요',
          content: '다양한 색깔의 과일을 먹으면 건강해져요!',
          emoji: '🍎',
        },
        {
          id: '3',
          title: '운동을 즐겨요',
          content: '매일 30분씩 재미있게 움직여요!',
          emoji: '⚽',
        },
      ],
    });
  }),

  // 랜덤 건강 팁
  http.get(`${API_BASE_URL}/api/tips/random`, () => {
    const tips = [
      { title: '물을 충분히 마셔요!', emoji: '💧' },
      { title: '매일 과일을 먹어요', emoji: '🍎' },
      { title: '운동을 즐겨요', emoji: '⚽' },
    ];

    const randomTip = tips[Math.floor(Math.random() * tips.length)];

    return HttpResponse.json(randomTip);
  }),

  // 가게 검색 (Kakao API Mock)
  http.get(`${API_BASE_URL}/api/stores/search`, ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get('query');

    return HttpResponse.json({
      stores: [
        {
          id: '1',
          name: '건강한 식당',
          address: '서울특별시 강남구 테헤란로 123',
          lat: 37.498095,
          lng: 127.027610,
          distance: 500,
        },
        {
          id: '2',
          name: '영양밥상',
          address: '서울특별시 강남구 역삼동 456',
          lat: 37.500613,
          lng: 127.036431,
          distance: 800,
        },
      ],
      total: 2,
    });
  }),
];

/**
 * 에러 핸들러 (테스트용)
 */
export const errorHandlers = [
  // 서버 에러
  http.get(`${API_BASE_URL}/api/error/500`, () => {
    return HttpResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }),

  // 인증 에러
  http.get(`${API_BASE_URL}/api/error/401`, () => {
    return HttpResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }),

  // Not Found
  http.get(`${API_BASE_URL}/api/error/404`, () => {
    return HttpResponse.json(
      { error: 'Not Found' },
      { status: 404 }
    );
  }),

  // Bad Request
  http.post(`${API_BASE_URL}/api/error/400`, () => {
    return HttpResponse.json(
      { error: 'Bad Request' },
      { status: 400 }
    );
  }),
];
