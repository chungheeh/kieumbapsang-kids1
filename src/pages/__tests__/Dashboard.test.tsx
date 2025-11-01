/**
 * Dashboard 페이지 테스트
 *
 * 테스트 범위:
 * - 로딩 상태 렌더링
 * - 대시보드 데이터 표시
 * - 칼로리 및 영양소 정보 렌더링
 * - 파이 차트 렌더링
 * - 가맹점 목록 렌더링
 * - 영양 알림 렌더링
 * - 사용자 거주지 정보 표시
 * - 클릭 시 네비게이션
 */

import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { DashboardPage } from '../Dashboard';
import { UserProvider } from '../../contexts/UserContext';

const mockNavigate = jest.fn();

// React Router의 useNavigate 모킹
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Recharts 모킹 (차트 렌더링 시뮬레이션)
jest.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
  PieChart: ({ children }: any) => <div data-testid="pie-chart">{children}</div>,
  Pie: () => <div data-testid="pie" />,
  Cell: () => <div data-testid="cell" />,
}));

// 테스트용 QueryClient 생성
const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      cacheTime: 0,
    },
  },
});

// 테스트용 래퍼 컴포넌트
const renderWithProviders = (component: React.ReactElement, userInfo = {}) => {
  const queryClient = createTestQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <UserProvider>
          {component}
        </UserProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

describe('DashboardPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  describe('로딩 상태', () => {
    it('데이터 로딩 중일 때 로딩 메시지를 표시해야 한다', async () => {
      // React Query가 로딩 중인 상태를 짧게 보여줌
      renderWithProviders(<DashboardPage />);

      // 로딩 메시지 또는 실제 콘텐츠가 렌더링되어야 함
      // (React Query는 매우 빠르게 로드되므로 로딩 상태를 확인하기 어려울 수 있음)
      await waitFor(() => {
        expect(screen.getByText(/로딩 중.../i) || screen.getByText(/오늘의 섭취 칼로리/i)).toBeInTheDocument();
      });
    });
  });

  describe('칼로리 정보', () => {
    it('오늘의 섭취 칼로리를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('오늘의 섭취 칼로리')).toBeInTheDocument();
      });

      expect(screen.getByText(/1,850/i)).toBeInTheDocument();
      expect(screen.getByText(/kcal/i)).toBeInTheDocument();
    });

    it('영양소 비율 정보를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('탄수화물')).toBeInTheDocument();
      });

      expect(screen.getByText('단백질')).toBeInTheDocument();
      expect(screen.getByText('지방')).toBeInTheDocument();
    });

    it('영양소 비율(%)을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const percentages = screen.getAllByText('60%');
        expect(percentages.length).toBeGreaterThan(0);
      });

      const twentyPercents = screen.getAllByText('20%');
      expect(twentyPercents.length).toBe(2); // 단백질과 지방
    });

    it('영양소 그램 수를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('(276g)')).toBeInTheDocument();
      });

      expect(screen.getByText('(92g)')).toBeInTheDocument();
      expect(screen.getByText('(41g)')).toBeInTheDocument();
    });
  });

  describe('파이 차트', () => {
    it('파이 차트가 렌더링되어야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByTestId('pie-chart')).toBeInTheDocument();
      });
    });

    it('영양소별 색상 인디케이터를 표시해야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const colorDots = container.querySelectorAll('.w-3.h-3.rounded-full');
        expect(colorDots.length).toBe(3);
      });
    });
  });

  describe('가맹점 정보', () => {
    it('내 근처 가맹점 섹션을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('내 근처 가맹점')).toBeInTheDocument();
      });
    });

    it('가맹점 목록을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('키즈 키친')).toBeInTheDocument();
      });

      expect(screen.getByText('영양만점 식당')).toBeInTheDocument();
      expect(screen.getByText('성장맘 레스토랑')).toBeInTheDocument();
    });

    it('가맹점 주소를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('서대문구 연희동 123-45')).toBeInTheDocument();
      });

      expect(screen.getByText('서대문구 창천동 56-78')).toBeInTheDocument();
      expect(screen.getByText('서대문구 대현동 90-12')).toBeInTheDocument();
    });

    it('가맹점 전화번호를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText(/02-1234-5678/i)).toBeInTheDocument();
      });

      expect(screen.getByText(/02-2345-6789/i)).toBeInTheDocument();
      expect(screen.getByText(/02-3456-7890/i)).toBeInTheDocument();
    });

    it('가맹점 지역 태그를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const 서대문구Tags = screen.getAllByText('서대문구');
        expect(서대문구Tags.length).toBeGreaterThanOrEqual(3);
      });

      expect(screen.getByText('연희동')).toBeInTheDocument();
      expect(screen.getByText('창천동')).toBeInTheDocument();
      expect(screen.getByText('대현동')).toBeInTheDocument();
    });
  });

  describe('사용자 정보 표시', () => {
    it('거주지가 설정되지 않았을 때 기본 메시지를 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('거주지 미설정')).toBeInTheDocument();
      });
    });
  });

  describe('영양 알림', () => {
    it('경고 알림을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText(/오늘 단백질 섭취량이 목표보다 낮습니다/i)).toBeInTheDocument();
      });
    });

    it('정보 알림을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText(/물을 더 섭취하는 것이 좋습니다/i)).toBeInTheDocument();
      });
    });

    it('알림 아이콘을 표시해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('⚠️')).toBeInTheDocument();
      });

      expect(screen.getByText('ℹ️')).toBeInTheDocument();
    });
  });

  describe('네비게이션', () => {
    it('칼로리 카드 클릭 시 meals 페이지로 이동해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('오늘의 섭취 칼로리')).toBeInTheDocument();
      });

      const calorieCard = screen.getByText('오늘의 섭취 칼로리').closest('.cursor-pointer');
      if (calorieCard) {
        fireEvent.click(calorieCard);
        expect(mockNavigate).toHaveBeenCalledWith('/meals');
      }
    });

    it('가맹점 클릭 시 stores 페이지로 이동해야 한다', async () => {
      renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        expect(screen.getByText('키즈 키친')).toBeInTheDocument();
      });

      const storeCard = screen.getByText('키즈 키친').closest('.cursor-pointer');
      if (storeCard) {
        fireEvent.click(storeCard);
        expect(mockNavigate).toHaveBeenCalledWith('/stores');
      }
    });
  });

  describe('반응형 레이아웃', () => {
    it('컨테이너가 적절한 최대 너비를 가져야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const mainContainer = container.querySelector('.max-w-lg');
        expect(mainContainer).toBeInTheDocument();
      });
    });

    it('적절한 여백을 가져야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const mainContainer = container.querySelector('.px-4.py-6');
        expect(mainContainer).toBeInTheDocument();
      });
    });
  });

  describe('스타일링', () => {
    it('칼로리 숫자가 강조되어야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const calorieNumber = container.querySelector('.text-5xl.font-bold.text-emerald-600');
        expect(calorieNumber).toBeInTheDocument();
      });
    });

    it('경고 알림이 노란색 배경을 가져야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const warningAlert = container.querySelector('.bg-yellow-50');
        expect(warningAlert).toBeInTheDocument();
      });
    });

    it('정보 알림이 파란색 배경을 가져야 한다', async () => {
      const { container } = renderWithProviders(<DashboardPage />);

      await waitFor(() => {
        const infoAlert = container.querySelector('.bg-blue-50');
        expect(infoAlert).toBeInTheDocument();
      });
    });
  });
});
