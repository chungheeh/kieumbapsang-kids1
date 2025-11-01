/**
 * Button 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 기본 렌더링
 * - variant 속성 (default, destructive, outline, secondary, ghost, link)
 * - size 속성 (default, sm, lg, icon)
 * - isLoading 상태
 * - disabled 상태
 * - 사용자 인터랙션 (클릭 이벤트)
 * - forwardRef 기능
 * - 커스텀 className
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  describe('기본 렌더링', () => {
    it('children을 올바르게 렌더링해야 한다', () => {
      render(<Button>클릭하세요</Button>);
      expect(screen.getByRole('button', { name: '클릭하세요' })).toBeInTheDocument();
    });

    it('button 요소로 렌더링되어야 한다', () => {
      render(<Button>버튼</Button>);
      const button = screen.getByRole('button');
      expect(button.tagName).toBe('BUTTON');
    });
  });

  describe('variant 속성', () => {
    it('default variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="default">Default</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-emerald-500');
    });

    it('destructive variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="destructive">Destructive</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-destructive-500');
    });

    it('outline variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="outline">Outline</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('border-2', 'border-neutral-300', 'bg-transparent');
    });

    it('secondary variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="secondary">Secondary</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-chart-500');
    });

    it('ghost variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="ghost">Ghost</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('hover:bg-neutral-100');
    });

    it('link variant 스타일이 적용되어야 한다', () => {
      render(<Button variant="link">Link</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-emerald-500', 'underline-offset-4');
    });
  });

  describe('size 속성', () => {
    it('default size 스타일이 적용되어야 한다', () => {
      render(<Button size="default">Default Size</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-12', 'py-3', 'px-6');
    });

    it('sm size 스타일이 적용되어야 한다', () => {
      render(<Button size="sm">Small</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-10', 'px-4');
    });

    it('lg size 스타일이 적용되어야 한다', () => {
      render(<Button size="lg">Large</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-14', 'px-8');
    });

    it('icon size 스타일이 적용되어야 한다', () => {
      render(<Button size="icon">🔍</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-12', 'w-12');
    });
  });

  describe('isLoading 속성', () => {
    it('로딩 중일 때 스피너가 표시되어야 한다', () => {
      render(<Button isLoading>로딩 중</Button>);
      const svg = document.querySelector('svg.animate-spin');
      expect(svg).toBeInTheDocument();
    });

    it('로딩 중일 때 버튼이 비활성화되어야 한다', () => {
      render(<Button isLoading>로딩 중</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('로딩 중이 아닐 때 스피너가 표시되지 않아야 한다', () => {
      render(<Button isLoading={false}>정상</Button>);
      const svg = document.querySelector('svg.animate-spin');
      expect(svg).not.toBeInTheDocument();
    });

    it('로딩 중에도 children이 표시되어야 한다', () => {
      render(<Button isLoading>로딩 중</Button>);
      expect(screen.getByText('로딩 중')).toBeInTheDocument();
    });
  });

  describe('disabled 속성', () => {
    it('disabled 속성이 true일 때 버튼이 비활성화되어야 한다', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('disabled 속성이 true일 때 opacity가 적용되어야 한다', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('disabled:opacity-50');
    });

    it('disabled 속성이 false일 때 버튼이 활성화되어야 한다', () => {
      render(<Button disabled={false}>Enabled</Button>);
      const button = screen.getByRole('button');
      expect(button).not.toBeDisabled();
    });
  });

  describe('사용자 인터랙션', () => {
    it('클릭 이벤트가 발생해야 한다', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click Me</Button>);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('disabled 상태에서는 클릭 이벤트가 발생하지 않아야 한다', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} disabled>Click Me</Button>);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it('로딩 중에는 클릭 이벤트가 발생하지 않아야 한다', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} isLoading>Click Me</Button>);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('forwardRef', () => {
    it('ref가 button 요소에 전달되어야 한다', () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Button</Button>);

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.textContent).toBe('Button');
    });

    it('ref를 통해 button 요소에 접근할 수 있어야 한다', () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Button</Button>);

      expect(ref.current).not.toBeNull();
      ref.current?.focus();
      expect(document.activeElement).toBe(ref.current);
    });
  });

  describe('커스텀 className', () => {
    it('커스텀 className이 추가되어야 한다', () => {
      render(<Button className="custom-class">Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('기본 className과 커스텀 className이 함께 적용되어야 한다', () => {
      render(<Button className="custom-class">Button</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
      expect(button).toHaveClass('inline-flex');
    });
  });

  describe('기타 HTML 속성', () => {
    it('type 속성이 전달되어야 한다', () => {
      render(<Button type="submit">Submit</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'submit');
    });

    it('aria-label 속성이 전달되어야 한다', () => {
      render(<Button aria-label="Close">X</Button>);
      const button = screen.getByRole('button', { name: 'Close' });
      expect(button).toHaveAttribute('aria-label', 'Close');
    });

    it('data 속성이 전달되어야 한다', () => {
      render(<Button data-testid="custom-button">Button</Button>);
      const button = screen.getByTestId('custom-button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('조합 테스트', () => {
    it('여러 속성을 조합할 수 있어야 한다', () => {
      const handleClick = jest.fn();
      render(
        <Button
          variant="destructive"
          size="lg"
          onClick={handleClick}
          className="custom-class"
        >
          Delete
        </Button>
      );

      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-destructive-500');
      expect(button).toHaveClass('h-14');
      expect(button).toHaveClass('custom-class');

      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalled();
    });
  });
});
