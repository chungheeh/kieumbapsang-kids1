import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../Card';

describe('Card Accessibility Tests', () => {
  it('should have no accessibility violations (기본 Card)', async () => {
    const { container } = render(<Card>카드 내용</Card>);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (CardHeader)', async () => {
    const { container } = render(
      <Card>
        <CardHeader>헤더 내용</CardHeader>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (CardTitle)', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>카드 제목</CardTitle>
        </CardHeader>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (CardDescription)', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>제목</CardTitle>
          <CardDescription>설명 텍스트</CardDescription>
        </CardHeader>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (CardContent)', async () => {
    const { container } = render(
      <Card>
        <CardContent>본문 내용</CardContent>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (CardFooter)', async () => {
    const { container } = render(
      <Card>
        <CardFooter>푸터 내용</CardFooter>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (전체 조합)', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>영양 정보</CardTitle>
          <CardDescription>오늘의 영양 섭취 현황</CardDescription>
        </CardHeader>
        <CardContent>
          <p>칼로리: 1850 kcal</p>
          <p>단백질: 75g</p>
          <p>탄수화물: 240g</p>
        </CardContent>
        <CardFooter>
          <button>자세히 보기</button>
        </CardFooter>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (클릭 가능한 Card)', async () => {
    const handleClick = jest.fn();
    const { container } = render(
      <Card onClick={handleClick} role="button" tabIndex={0}>
        <CardContent>클릭 가능한 카드</CardContent>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (중첩된 Card)', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>부모 카드</CardTitle>
        </CardHeader>
        <CardContent>
          <Card>
            <CardHeader>
              <CardTitle>중첩된 카드</CardTitle>
            </CardHeader>
            <CardContent>중첩된 내용</CardContent>
          </Card>
        </CardContent>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have no accessibility violations (커스텀 className)', async () => {
    const { container } = render(
      <Card className="custom-card">
        <CardHeader className="custom-header">
          <CardTitle className="custom-title">커스텀 스타일</CardTitle>
        </CardHeader>
        <CardContent className="custom-content">내용</CardContent>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper semantic structure', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>제목</CardTitle>
        </CardHeader>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // CardTitle은 h3 요소여야 함
    const title = container.querySelector('h3');
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent('제목');
  });

  it('should maintain accessibility with interactive elements', async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>인터랙티브 카드</CardTitle>
        </CardHeader>
        <CardContent>
          <button>액션 1</button>
          <button>액션 2</button>
        </CardContent>
        <CardFooter>
          <a href="/more">더 보기</a>
        </CardFooter>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();

    // 모든 인터랙티브 요소가 접근 가능해야 함
    const buttons = container.querySelectorAll('button');
    expect(buttons).toHaveLength(2);
    buttons.forEach((button) => {
      expect(button).not.toHaveAttribute('tabIndex', '-1');
    });
  });
});
