/**
 * Input 컴포넌트 테스트
 *
 * 테스트 범위:
 * - 기본 렌더링
 * - error 상태
 * - helperText 표시
 * - disabled 상태
 * - 사용자 인터랙션 (입력, 포커스)
 * - forwardRef 기능
 * - 커스텀 className
 * - HTML 속성 전달
 * - placeholder
 * - input types (text, email, password, number 등)
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../Input';

describe('Input', () => {
  describe('기본 렌더링', () => {
    it('input 요소가 렌더링되어야 한다', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('input 요소로 렌더링되어야 한다', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input.tagName).toBe('INPUT');
    });

    it('기본 스타일이 적용되어야 한다', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass(
        'flex',
        'h-14',
        'w-full',
        'rounded-lg',
        'border-2',
        'border-neutral-300',
        'bg-white'
      );
    });

    it('wrapper div가 렌더링되어야 한다', () => {
      const { container } = render(<Input />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('w-full');
    });
  });

  describe('placeholder', () => {
    it('placeholder가 표시되어야 한다', () => {
      render(<Input placeholder="이름을 입력하세요" />);
      const input = screen.getByPlaceholderText('이름을 입력하세요');
      expect(input).toBeInTheDocument();
    });

    it('placeholder 스타일이 적용되어야 한다', () => {
      render(<Input placeholder="입력하세요" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('placeholder:text-neutral-400');
    });
  });

  describe('error 속성', () => {
    it('error가 false일 때 기본 border 색상이 적용되어야 한다', () => {
      render(<Input error={false} />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-neutral-300');
      expect(input).not.toHaveClass('border-destructive-500');
    });

    it('error가 true일 때 error border 색상이 적용되어야 한다', () => {
      render(<Input error={true} />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-destructive-500');
    });

    it('error가 true일 때 focus ring 색상이 error 색상이어야 한다', () => {
      render(<Input error={true} />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('focus:ring-destructive-500');
    });
  });

  describe('helperText', () => {
    it('helperText가 없을 때 표시되지 않아야 한다', () => {
      const { container } = render(<Input />);
      const helperText = container.querySelector('p');
      expect(helperText).not.toBeInTheDocument();
    });

    it('helperText가 있을 때 표시되어야 한다', () => {
      render(<Input helperText="도움말 텍스트" />);
      expect(screen.getByText('도움말 텍스트')).toBeInTheDocument();
    });

    it('helperText가 error 없이 표시될 때 중립 색상이어야 한다', () => {
      const { container } = render(<Input helperText="도움말" error={false} />);
      const helperText = container.querySelector('p');
      expect(helperText).toHaveClass('text-neutral-500');
      expect(helperText).not.toHaveClass('text-destructive-500');
    });

    it('helperText가 error와 함께 표시될 때 error 색상이어야 한다', () => {
      const { container } = render(<Input helperText="오류 메시지" error={true} />);
      const helperText = container.querySelector('p');
      expect(helperText).toHaveClass('text-destructive-500');
    });

    it('helperText 기본 스타일이 적용되어야 한다', () => {
      const { container } = render(<Input helperText="도움말" />);
      const helperText = container.querySelector('p');
      expect(helperText).toHaveClass('mt-2', 'text-sm', 'font-medium');
    });
  });

  describe('disabled 속성', () => {
    it('disabled 속성이 true일 때 input이 비활성화되어야 한다', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('disabled 속성이 true일 때 opacity가 적용되어야 한다', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:opacity-50');
    });

    it('disabled 속성이 true일 때 cursor 스타일이 적용되어야 한다', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:cursor-not-allowed');
    });

    it('disabled 속성이 false일 때 input이 활성화되어야 한다', () => {
      render(<Input disabled={false} />);
      const input = screen.getByRole('textbox');
      expect(input).not.toBeDisabled();
    });
  });

  describe('사용자 인터랙션', () => {
    it('입력값이 변경되어야 한다', () => {
      const handleChange = jest.fn();
      render(<Input onChange={handleChange} />);

      const input = screen.getByRole('textbox') as HTMLInputElement;
      fireEvent.change(input, { target: { value: '테스트' } });

      expect(handleChange).toHaveBeenCalled();
      expect(input.value).toBe('테스트');
    });

    it('포커스 이벤트가 발생해야 한다', () => {
      const handleFocus = jest.fn();
      render(<Input onFocus={handleFocus} />);

      const input = screen.getByRole('textbox');
      fireEvent.focus(input);

      expect(handleFocus).toHaveBeenCalled();
    });

    it('blur 이벤트가 발생해야 한다', () => {
      const handleBlur = jest.fn();
      render(<Input onBlur={handleBlur} />);

      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      fireEvent.blur(input);

      expect(handleBlur).toHaveBeenCalled();
    });

    it('disabled 상태에서는 입력할 수 없어야 한다', () => {
      const handleChange = jest.fn();
      render(<Input disabled onChange={handleChange} />);

      const input = screen.getByRole('textbox') as HTMLInputElement;

      // disabled 상태에서는 사용자가 직접 입력할 수 없음
      expect(input).toBeDisabled();
    });
  });

  describe('forwardRef', () => {
    it('ref가 input 요소에 전달되어야 한다', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input ref={ref} />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it('ref를 통해 input 요소에 접근할 수 있어야 한다', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input ref={ref} />);

      expect(ref.current).not.toBeNull();
      ref.current?.focus();
      expect(document.activeElement).toBe(ref.current);
    });

    it('ref를 통해 input 값을 설정할 수 있어야 한다', () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input ref={ref} />);

      if (ref.current) {
        ref.current.value = '프로그래밍 방식으로 설정';
      }

      expect(ref.current?.value).toBe('프로그래밍 방식으로 설정');
    });
  });

  describe('커스텀 className', () => {
    it('커스텀 className이 input에 추가되어야 한다', () => {
      render(<Input className="custom-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-input');
    });

    it('기본 className과 커스텀 className이 함께 적용되어야 한다', () => {
      render(<Input className="custom-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-input');
      expect(input).toHaveClass('rounded-lg');
    });
  });

  describe('HTML 속성 전달', () => {
    it('type 속성이 전달되어야 한다', () => {
      render(<Input type="email" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('type', 'email');
    });

    it('id 속성이 전달되어야 한다', () => {
      render(<Input id="email-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('id', 'email-input');
    });

    it('name 속성이 전달되어야 한다', () => {
      render(<Input name="username" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('name', 'username');
    });

    it('required 속성이 전달되어야 한다', () => {
      render(<Input required />);
      const input = screen.getByRole('textbox');
      expect(input).toBeRequired();
    });

    it('aria-label 속성이 전달되어야 한다', () => {
      render(<Input aria-label="이메일 주소" />);
      const input = screen.getByLabelText('이메일 주소');
      expect(input).toBeInTheDocument();
    });

    it('data 속성이 전달되어야 한다', () => {
      render(<Input data-testid="custom-input" />);
      const input = screen.getByTestId('custom-input');
      expect(input).toBeInTheDocument();
    });
  });

  describe('input types', () => {
    it('password type이 작동해야 한다', () => {
      render(<Input type="password" />);
      const input = document.querySelector('input[type="password"]');
      expect(input).toBeInTheDocument();
    });

    it('email type이 작동해야 한다', () => {
      render(<Input type="email" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('type', 'email');
    });

    it('number type이 작동해야 한다', () => {
      render(<Input type="number" />);
      const input = document.querySelector('input[type="number"]');
      expect(input).toBeInTheDocument();
    });

    it('tel type이 작동해야 한다', () => {
      render(<Input type="tel" />);
      const input = document.querySelector('input[type="tel"]');
      expect(input).toBeInTheDocument();
    });
  });

  describe('value와 defaultValue', () => {
    it('value prop이 작동해야 한다 (controlled)', () => {
      const { rerender } = render(<Input value="초기값" onChange={() => {}} />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('초기값');

      rerender(<Input value="변경된 값" onChange={() => {}} />);
      expect(input.value).toBe('변경된 값');
    });

    it('defaultValue prop이 작동해야 한다 (uncontrolled)', () => {
      render(<Input defaultValue="기본값" />);
      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('기본값');
    });
  });

  describe('조합 테스트', () => {
    it('error와 helperText를 함께 사용할 수 있어야 한다', () => {
      const { container } = render(
        <Input error={true} helperText="이메일 형식이 올바르지 않습니다" />
      );

      const input = screen.getByRole('textbox');
      const helperText = container.querySelector('p');

      expect(input).toHaveClass('border-destructive-500');
      expect(helperText).toHaveClass('text-destructive-500');
      expect(screen.getByText('이메일 형식이 올바르지 않습니다')).toBeInTheDocument();
    });

    it('모든 속성을 조합할 수 있어야 한다', () => {
      const handleChange = jest.fn();
      const { container } = render(
        <Input
          type="email"
          placeholder="email@example.com"
          error={false}
          helperText="올바른 이메일 형식입니다"
          className="custom-input"
          onChange={handleChange}
        />
      );

      const input = screen.getByRole('textbox');
      const helperText = container.querySelector('p');

      expect(input).toHaveAttribute('type', 'email');
      expect(input).toHaveAttribute('placeholder', 'email@example.com');
      expect(input).toHaveClass('custom-input');
      expect(helperText).toHaveClass('text-neutral-500');

      fireEvent.change(input, { target: { value: 'test@example.com' } });
      expect(handleChange).toHaveBeenCalled();
    });
  });
});
