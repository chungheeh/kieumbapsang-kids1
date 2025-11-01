/**
 * Card 컴포넌트 테스트
 *
 * 테스트 범위:
 * - Card: 기본 카드 컨테이너
 * - CardHeader: 카드 헤더
 * - CardTitle: 카드 제목
 * - CardDescription: 카드 설명
 * - CardContent: 카드 본문
 * - CardFooter: 카드 푸터
 * - 조합 테스트: 여러 하위 컴포넌트 조합
 * - 커스텀 className
 * - HTML 속성 전달
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../Card';

describe('Card', () => {
  describe('Card 기본 렌더링', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<Card>카드 내용</Card>);
      expect(screen.getByText('카드 내용')).toBeInTheDocument();
    });

    it('div 요소로 렌더링되어야 한다', () => {
      const { container } = render(<Card>카드</Card>);
      const card = container.firstChild;
      expect(card?.nodeName).toBe('DIV');
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<Card>카드</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('bg-white', 'rounded-xl', 'border-2', 'border-neutral-200', 'shadow-soft');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<Card className="custom-card">카드</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('custom-card');
      expect(card).toHaveClass('bg-white'); // 기본 클래스도 유지
    });

    it('HTML 속성이 전달되어야 한다', () => {
      const { container } = render(<Card data-testid="test-card">카드</Card>);
      const card = screen.getByTestId('test-card');
      expect(card).toBeInTheDocument();
    });
  });

  describe('CardHeader', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<CardHeader>헤더 내용</CardHeader>);
      expect(screen.getByText('헤더 내용')).toBeInTheDocument();
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<CardHeader>헤더</CardHeader>);
      const header = container.firstChild as HTMLElement;
      expect(header).toHaveClass('flex', 'flex-col', 'space-y-2', 'p-6');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<CardHeader className="custom-header">헤더</CardHeader>);
      const header = container.firstChild as HTMLElement;
      expect(header).toHaveClass('custom-header');
      expect(header).toHaveClass('p-6'); // 기본 클래스도 유지
    });
  });

  describe('CardTitle', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<CardTitle>제목</CardTitle>);
      expect(screen.getByText('제목')).toBeInTheDocument();
    });

    it('h3 요소로 렌더링되어야 한다', () => {
      const { container } = render(<CardTitle>제목</CardTitle>);
      const title = container.firstChild as HTMLElement;
      expect(title.tagName).toBe('H3');
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<CardTitle>제목</CardTitle>);
      const title = container.firstChild as HTMLElement;
      expect(title).toHaveClass('text-xl', 'font-bold', 'leading-none', 'tracking-tight');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<CardTitle className="custom-title">제목</CardTitle>);
      const title = container.firstChild as HTMLElement;
      expect(title).toHaveClass('custom-title');
      expect(title).toHaveClass('font-bold'); // 기본 클래스도 유지
    });
  });

  describe('CardDescription', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<CardDescription>설명 텍스트</CardDescription>);
      expect(screen.getByText('설명 텍스트')).toBeInTheDocument();
    });

    it('p 요소로 렌더링되어야 한다', () => {
      const { container } = render(<CardDescription>설명</CardDescription>);
      const description = container.firstChild as HTMLElement;
      expect(description.tagName).toBe('P');
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<CardDescription>설명</CardDescription>);
      const description = container.firstChild as HTMLElement;
      expect(description).toHaveClass('text-sm', 'text-neutral-500');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<CardDescription className="custom-desc">설명</CardDescription>);
      const description = container.firstChild as HTMLElement;
      expect(description).toHaveClass('custom-desc');
      expect(description).toHaveClass('text-neutral-500'); // 기본 클래스도 유지
    });
  });

  describe('CardContent', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<CardContent>본문 내용</CardContent>);
      expect(screen.getByText('본문 내용')).toBeInTheDocument();
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<CardContent>본문</CardContent>);
      const content = container.firstChild as HTMLElement;
      expect(content).toHaveClass('p-6', 'pt-0');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<CardContent className="custom-content">본문</CardContent>);
      const content = container.firstChild as HTMLElement;
      expect(content).toHaveClass('custom-content');
      expect(content).toHaveClass('p-6'); // 기본 클래스도 유지
    });
  });

  describe('CardFooter', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<CardFooter>푸터 내용</CardFooter>);
      expect(screen.getByText('푸터 내용')).toBeInTheDocument();
    });

    it('기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<CardFooter>푸터</CardFooter>);
      const footer = container.firstChild as HTMLElement;
      expect(footer).toHaveClass('flex', 'items-center', 'p-6', 'pt-0');
    });

    it('커스텀 className이 추가되어야 한다', () => {
      const { container } = render(<CardFooter className="custom-footer">푸터</CardFooter>);
      const footer = container.firstChild as HTMLElement;
      expect(footer).toHaveClass('custom-footer');
      expect(footer).toHaveClass('flex'); // 기본 클래스도 유지
    });
  });

  describe('조합 테스트', () => {
    it('모든 하위 컴포넌트를 조합할 수 있어야 한다', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>카드 제목</CardTitle>
            <CardDescription>카드 설명</CardDescription>
          </CardHeader>
          <CardContent>카드 본문</CardContent>
          <CardFooter>카드 푸터</CardFooter>
        </Card>
      );

      expect(screen.getByText('카드 제목')).toBeInTheDocument();
      expect(screen.getByText('카드 설명')).toBeInTheDocument();
      expect(screen.getByText('카드 본문')).toBeInTheDocument();
      expect(screen.getByText('카드 푸터')).toBeInTheDocument();
    });

    it('일부 하위 컴포넌트만 사용할 수 있어야 한다', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>간단한 카드</CardTitle>
          </CardHeader>
          <CardContent>본문만 있는 카드</CardContent>
        </Card>
      );

      expect(screen.getByText('간단한 카드')).toBeInTheDocument();
      expect(screen.getByText('본문만 있는 카드')).toBeInTheDocument();
    });

    it('중첩된 구조를 지원해야 한다', () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>부모 카드</CardTitle>
          </CardHeader>
          <CardContent>
            <Card>
              <CardContent>중첩된 카드</CardContent>
            </Card>
          </CardContent>
        </Card>
      );

      expect(screen.getByText('부모 카드')).toBeInTheDocument();
      expect(screen.getByText('중첩된 카드')).toBeInTheDocument();
    });

    it('커스텀 요소를 children으로 받을 수 있어야 한다', () => {
      render(
        <Card>
          <CardContent>
            <button>액션 버튼</button>
            <p>추가 텍스트</p>
          </CardContent>
        </Card>
      );

      expect(screen.getByRole('button', { name: '액션 버튼' })).toBeInTheDocument();
      expect(screen.getByText('추가 텍스트')).toBeInTheDocument();
    });
  });

  describe('HTML 속성 전달', () => {
    it('Card에 onClick 이벤트를 전달할 수 있어야 한다', () => {
      const handleClick = jest.fn();
      const { container } = render(<Card onClick={handleClick}>클릭 가능한 카드</Card>);
      const card = container.firstChild as HTMLElement;

      card.click();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('CardHeader에 id를 전달할 수 있어야 한다', () => {
      const { container } = render(<CardHeader id="header-id">헤더</CardHeader>);
      const header = container.firstChild as HTMLElement;
      expect(header).toHaveAttribute('id', 'header-id');
    });

    it('CardTitle에 aria 속성을 전달할 수 있어야 한다', () => {
      const { container } = render(<CardTitle aria-level={1}>제목</CardTitle>);
      const title = container.firstChild as HTMLElement;
      expect(title).toHaveAttribute('aria-level', '1');
    });

    it('CardContent에 data 속성을 전달할 수 있어야 한다', () => {
      const { container } = render(<CardContent data-section="main">본문</CardContent>);
      const content = container.firstChild as HTMLElement;
      expect(content).toHaveAttribute('data-section', 'main');
    });

    it('CardFooter에 role을 전달할 수 있어야 한다', () => {
      const { container } = render(<CardFooter role="contentinfo">푸터</CardFooter>);
      const footer = container.firstChild as HTMLElement;
      expect(footer).toHaveAttribute('role', 'contentinfo');
    });
  });

  describe('빈 children 처리', () => {
    it('빈 children으로 Card를 렌더링할 수 있어야 한다', () => {
      const { container } = render(<Card />);
      const card = container.firstChild as HTMLElement;
      expect(card).toBeInTheDocument();
      expect(card).toHaveClass('bg-white');
    });

    it('빈 children으로 CardHeader를 렌더링할 수 있어야 한다', () => {
      const { container } = render(<CardHeader />);
      const header = container.firstChild as HTMLElement;
      expect(header).toBeInTheDocument();
    });

    it('null children을 처리할 수 있어야 한다', () => {
      const { container } = render(<Card>{null}</Card>);
      const card = container.firstChild as HTMLElement;
      expect(card).toBeInTheDocument();
    });
  });
});
