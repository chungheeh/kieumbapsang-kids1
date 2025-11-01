import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Input } from '../Input';

describe('Input Accessibility Tests', () => {
  it('should have no accessibility violations (기본 Input)', async () => {
    const { container } = render(<Input aria-label="기본 입력" />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (placeholder)', async () => {
    const { container } = render(
      <Input placeholder="이름을 입력하세요" aria-label="이름" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (error 상태)', async () => {
    const { container } = render(
      <Input
        error={true}
        helperText="이메일 형식이 올바르지 않습니다"
        aria-label="이메일"
        aria-invalid="true"
      />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (helperText)', async () => {
    const { container } = render(
      <Input
        helperText="영문, 숫자 조합 8자 이상"
        aria-label="비밀번호"
      />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (disabled 상태)', async () => {
    const { container } = render(
      <Input disabled aria-label="비활성화된 입력" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (required)', async () => {
    const { container } = render(
      <Input required aria-label="필수 입력" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('input types', () => {
    it('should have no violations (email type)', async () => {
      const { container } = render(
        <Input type="email" aria-label="이메일 주소" />
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (password type)', async () => {
      const { container } = render(
        <Input type="password" aria-label="비밀번호" />
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (number type)', async () => {
      const { container } = render(
        <Input type="number" aria-label="나이" />
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (tel type)', async () => {
      const { container } = render(
        <Input type="tel" aria-label="전화번호" />
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  it('should have proper label association', async () => {
    const { container } = render(
      <div>
        <label htmlFor="test-input">테스트 입력</label>
        <Input id="test-input" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const input = container.querySelector('#test-input');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('id', 'test-input');
  });

  it('should maintain accessibility with error and helperText', async () => {
    const { container } = render(
      <Input
        error={true}
        helperText="유효하지 않은 값입니다"
        aria-label="입력 필드"
        aria-invalid="true"
      />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const input = container.querySelector('input');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('should be keyboard accessible', async () => {
    const { container } = render(<Input aria-label="키보드 테스트" />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const input = container.querySelector('input');
    expect(input).toBeInTheDocument();
    expect(input).not.toHaveAttribute('tabIndex', '-1');
  });

  it('should have proper focus styles', async () => {
    const { container } = render(<Input aria-label="포커스 테스트" />);

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    const input = container.querySelector('input');
    expect(input?.className).toContain('focus:outline-none');
    expect(input?.className).toContain('focus:ring-2');
  });

  it('should maintain accessibility with custom className', async () => {
    const { container } = render(
      <Input className="custom-input" aria-label="커스텀 입력" />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should handle controlled input accessibly', async () => {
    const { container } = render(
      <Input
        value="제어된 값"
        onChange={() => {}}
        aria-label="제어된 입력"
      />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should maintain accessibility in forms', async () => {
    const { container } = render(
      <form>
        <div>
          <label htmlFor="username">사용자명</label>
          <Input id="username" name="username" required />
        </div>
        <div>
          <label htmlFor="email">이메일</label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="password">비밀번호</label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            helperText="8자 이상 입력하세요"
          />
        </div>
      </form>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
