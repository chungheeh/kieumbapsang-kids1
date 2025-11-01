/**
 * UserContext 테스트
 *
 * 테스트 범위:
 * - UserProvider 초기 상태
 * - updateUserInfo 부분 업데이트
 * - setUserInfo 전체 설정
 * - Guardian 정보 업데이트
 * - useUser 훅 에러 처리 (Provider 없이 사용)
 * - 여러 컴포넌트 간 상태 공유
 * - 복잡한 업데이트 시나리오
 */

import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { UserProvider, useUser } from '../UserContext';

// 테스트용 컴포넌트
const TestComponent = () => {
  const { userInfo, updateUserInfo, setUserInfo } = useUser();

  return (
    <div>
      <div data-testid="name">{userInfo.name}</div>
      <div data-testid="email">{userInfo.email}</div>
      <div data-testid="height">{userInfo.height}</div>
      <div data-testid="weight">{userInfo.weight}</div>
      <div data-testid="age">{userInfo.age}</div>
      <div data-testid="birthDate">{userInfo.birthDate}</div>
      <div data-testid="address">{userInfo.address}</div>
      {userInfo.guardian && (
        <div data-testid="guardian">
          {userInfo.guardian.name}-{userInfo.guardian.phone}-{userInfo.guardian.relationship}
        </div>
      )}

      <button
        onClick={() => updateUserInfo({ name: '철수' })}
        data-testid="update-name"
      >
        이름 업데이트
      </button>
      <button
        onClick={() => updateUserInfo({ height: '170', weight: '60' })}
        data-testid="update-multiple"
      >
        여러 필드 업데이트
      </button>
      <button
        onClick={() => setUserInfo({
          name: '영희',
          email: 'younghee@test.com',
          height: '165',
          weight: '55',
          age: '10',
          birthDate: '2014-05-20',
          address: '서울시 강남구'
        })}
        data-testid="set-all"
      >
        전체 설정
      </button>
      <button
        onClick={() => updateUserInfo({
          guardian: {
            name: '김보호',
            phone: '010-1234-5678',
            relationship: '부모'
          }
        })}
        data-testid="add-guardian"
      >
        보호자 추가
      </button>
    </div>
  );
};

// 상태 공유 테스트용 두 번째 컴포넌트
const SecondTestComponent = () => {
  const { userInfo } = useUser();
  return <div data-testid="second-name">{userInfo.name}</div>;
};

describe('UserContext', () => {
  describe('초기 상태', () => {
    it('기본값으로 빈 문자열을 가져야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      expect(screen.getByTestId('name')).toHaveTextContent('');
      expect(screen.getByTestId('email')).toHaveTextContent('');
      expect(screen.getByTestId('height')).toHaveTextContent('');
      expect(screen.getByTestId('weight')).toHaveTextContent('');
      expect(screen.getByTestId('age')).toHaveTextContent('');
      expect(screen.getByTestId('birthDate')).toHaveTextContent('');
      expect(screen.getByTestId('address')).toHaveTextContent('');
    });

    it('guardian는 초기에 undefined여야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      expect(screen.queryByTestId('guardian')).not.toBeInTheDocument();
    });
  });

  describe('updateUserInfo 부분 업데이트', () => {
    it('단일 필드를 업데이트할 수 있어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('update-name').click();
      });

      expect(screen.getByTestId('name')).toHaveTextContent('철수');
      // 다른 필드는 변경되지 않아야 함
      expect(screen.getByTestId('email')).toHaveTextContent('');
      expect(screen.getByTestId('height')).toHaveTextContent('');
    });

    it('여러 필드를 동시에 업데이트할 수 있어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('update-multiple').click();
      });

      expect(screen.getByTestId('height')).toHaveTextContent('170');
      expect(screen.getByTestId('weight')).toHaveTextContent('60');
      // 다른 필드는 변경되지 않아야 함
      expect(screen.getByTestId('name')).toHaveTextContent('');
    });

    it('이전 값을 유지하면서 새 값을 추가해야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      // 첫 번째 업데이트
      act(() => {
        screen.getByTestId('update-name').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('철수');

      // 두 번째 업데이트 - 이름은 유지되어야 함
      act(() => {
        screen.getByTestId('update-multiple').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('철수'); // 유지
      expect(screen.getByTestId('height')).toHaveTextContent('170'); // 새로 추가
      expect(screen.getByTestId('weight')).toHaveTextContent('60'); // 새로 추가
    });

    it('guardian 정보를 추가할 수 있어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('add-guardian').click();
      });

      expect(screen.getByTestId('guardian')).toHaveTextContent('김보호-010-1234-5678-부모');
    });
  });

  describe('setUserInfo 전체 설정', () => {
    it('전체 사용자 정보를 설정할 수 있어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('set-all').click();
      });

      expect(screen.getByTestId('name')).toHaveTextContent('영희');
      expect(screen.getByTestId('email')).toHaveTextContent('younghee@test.com');
      expect(screen.getByTestId('height')).toHaveTextContent('165');
      expect(screen.getByTestId('weight')).toHaveTextContent('55');
      expect(screen.getByTestId('age')).toHaveTextContent('10');
      expect(screen.getByTestId('birthDate')).toHaveTextContent('2014-05-20');
      expect(screen.getByTestId('address')).toHaveTextContent('서울시 강남구');
    });

    it('setUserInfo는 이전 값을 모두 대체해야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      // 먼저 updateUserInfo로 일부 설정
      act(() => {
        screen.getByTestId('update-name').click();
        screen.getByTestId('add-guardian').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('철수');
      expect(screen.getByTestId('guardian')).toBeInTheDocument();

      // setUserInfo로 전체 대체
      act(() => {
        screen.getByTestId('set-all').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('영희'); // 대체됨
      expect(screen.queryByTestId('guardian')).not.toBeInTheDocument(); // 삭제됨
    });
  });

  describe('useUser 훅', () => {
    it('Provider 없이 사용하면 에러를 발생시켜야 한다', () => {
      // 콘솔 에러를 숨기기 위해 임시로 mock
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        render(<TestComponent />);
      }).toThrow('useUser must be used within a UserProvider');

      consoleSpy.mockRestore();
    });

    it('Provider 내에서 사용하면 정상 작동해야 한다', () => {
      expect(() => {
        render(
          <UserProvider>
            <TestComponent />
          </UserProvider>
        );
      }).not.toThrow();
    });
  });

  describe('여러 컴포넌트 간 상태 공유', () => {
    it('같은 Provider 내의 여러 컴포넌트가 동일한 상태를 공유해야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
          <SecondTestComponent />
        </UserProvider>
      );

      // 첫 번째 컴포넌트에서 업데이트
      act(() => {
        screen.getByTestId('update-name').click();
      });

      // 두 컴포넌트 모두 업데이트된 값을 표시해야 함
      expect(screen.getByTestId('name')).toHaveTextContent('철수');
      expect(screen.getByTestId('second-name')).toHaveTextContent('철수');
    });

    it('상태 변경이 모든 구독 컴포넌트에 전파되어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
          <SecondTestComponent />
        </UserProvider>
      );

      // 초기 상태 확인
      expect(screen.getByTestId('name')).toHaveTextContent('');
      expect(screen.getByTestId('second-name')).toHaveTextContent('');

      // 업데이트
      act(() => {
        screen.getByTestId('set-all').click();
      });

      // 모든 컴포넌트가 업데이트되어야 함
      expect(screen.getByTestId('name')).toHaveTextContent('영희');
      expect(screen.getByTestId('second-name')).toHaveTextContent('영희');
    });
  });

  describe('복잡한 업데이트 시나리오', () => {
    it('연속적인 부분 업데이트가 누적되어야 한다', () => {
      const ComplexUpdateComponent = () => {
        const { userInfo, updateUserInfo } = useUser();

        return (
          <div>
            <div data-testid="info">
              {userInfo.name}-{userInfo.email}-{userInfo.height}
            </div>
            <button
              onClick={() => {
                updateUserInfo({ name: '민수' });
                updateUserInfo({ email: 'minsu@test.com' });
                updateUserInfo({ height: '175' });
              }}
              data-testid="multiple-updates"
            >
              연속 업데이트
            </button>
          </div>
        );
      };

      render(
        <UserProvider>
          <ComplexUpdateComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('multiple-updates').click();
      });

      expect(screen.getByTestId('info')).toHaveTextContent('민수-minsu@test.com-175');
    });

    it('guardian 정보를 부분 업데이트한 후 setUserInfo로 대체할 수 있어야 한다', () => {
      render(
        <UserProvider>
          <TestComponent />
        </UserProvider>
      );

      // guardian 추가
      act(() => {
        screen.getByTestId('add-guardian').click();
      });
      expect(screen.getByTestId('guardian')).toBeInTheDocument();

      // 전체 정보 설정 (guardian 없이)
      act(() => {
        screen.getByTestId('set-all').click();
      });
      expect(screen.queryByTestId('guardian')).not.toBeInTheDocument();
    });

    it('빈 문자열로 업데이트할 수 있어야 한다', () => {
      const EmptyUpdateComponent = () => {
        const { userInfo, updateUserInfo } = useUser();

        return (
          <div>
            <div data-testid="name">{userInfo.name || 'empty'}</div>
            <button
              onClick={() => updateUserInfo({ name: '철수' })}
              data-testid="set-name"
            >
              이름 설정
            </button>
            <button
              onClick={() => updateUserInfo({ name: '' })}
              data-testid="clear-name"
            >
              이름 제거
            </button>
          </div>
        );
      };

      render(
        <UserProvider>
          <EmptyUpdateComponent />
        </UserProvider>
      );

      // 이름 설정
      act(() => {
        screen.getByTestId('set-name').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('철수');

      // 이름 제거
      act(() => {
        screen.getByTestId('clear-name').click();
      });
      expect(screen.getByTestId('name')).toHaveTextContent('empty');
    });
  });

  describe('타입 안전성', () => {
    it('모든 필수 필드를 포함한 완전한 UserInfo를 설정할 수 있어야 한다', () => {
      const TypeSafeComponent = () => {
        const { userInfo, setUserInfo } = useUser();

        return (
          <div>
            <div data-testid="complete-info">
              {userInfo.name}-{userInfo.email}-{userInfo.height}-
              {userInfo.weight}-{userInfo.age}-{userInfo.birthDate}-{userInfo.address}
            </div>
            <button
              onClick={() => setUserInfo({
                name: '지우',
                email: 'jiwoo@test.com',
                height: '168',
                weight: '58',
                age: '12',
                birthDate: '2012-03-15',
                address: '부산시 해운대구',
                guardian: {
                  name: '박보호',
                  phone: '010-9876-5432',
                  relationship: '조부모'
                }
              })}
              data-testid="set-complete"
            >
              완전한 정보 설정
            </button>
          </div>
        );
      };

      render(
        <UserProvider>
          <TypeSafeComponent />
        </UserProvider>
      );

      act(() => {
        screen.getByTestId('set-complete').click();
      });

      expect(screen.getByTestId('complete-info')).toHaveTextContent(
        '지우-jiwoo@test.com-168-58-12-2012-03-15-부산시 해운대구'
      );
    });
  });
});
