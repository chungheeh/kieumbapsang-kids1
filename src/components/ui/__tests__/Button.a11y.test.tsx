import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Button } from '../Button';

describe('Button Accessibility Tests', () => {
  it('should have no accessibility violations (default variant)', async () => {
    const { container } = render(<Button>Click me</Button>);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (destructive variant)', async () => {
    const { container } = render(
      <Button variant="destructive">Delete</Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (outline variant)', async () => {
    const { container } = render(
      <Button variant="outline">Cancel</Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (disabled state)', async () => {
    const { container } = render(
      <Button disabled>Disabled Button</Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (loading state)', async () => {
    const { container } = render(
      <Button isLoading>Loading...</Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (with aria-label)', async () => {
    const { container } = render(
      <Button aria-label="Submit form">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should be keyboard accessible', async () => {
    const { container } = render(<Button>Keyboard Test</Button>);

    // 접근성 검증
    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // button 요소는 기본적으로 키보드 접근 가능
    const button = container.querySelector('button');
    expect(button).toBeInTheDocument();
    expect(button).not.toHaveAttribute('tabIndex', '-1');
  });

  it('should have proper focus styles', async () => {
    const { container, getByText } = render(<Button>Focus Test</Button>);

    const button = getByText('Focus Test');

    // focus-visible 클래스가 있는지 확인
    expect(button.className).toContain('focus-visible:outline-none');
    expect(button.className).toContain('focus-visible:ring-2');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('with different sizes', () => {
    it('should have no violations (small size)', async () => {
      const { container } = render(<Button size="sm">Small</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (large size)', async () => {
      const { container } = render(<Button size="lg">Large</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no violations (icon size)', async () => {
      const { container } = render(
        <Button size="icon" aria-label="Icon button">
          +
        </Button>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  it('should maintain accessibility with custom className', async () => {
    const { container } = render(
      <Button className="custom-class">Custom Button</Button>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
