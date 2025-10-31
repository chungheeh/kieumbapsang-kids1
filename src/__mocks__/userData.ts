// Mock 사용자 데이터

export interface MockUser {
  name: string;
  email: string;
  age: number;
  height: number;
  weight: number;
  birthDate: string;
  address: string;
  guardianName?: string;
  guardianPhone?: string;
}

/**
 * 기본 사용자 데이터
 */
export const defaultUser: MockUser = {
  name: '김철수',
  email: 'chulsoo@example.com',
  age: 10,
  height: 140,
  weight: 35,
  birthDate: '2014-03-15',
  address: '서울특별시 강남구 테헤란로 123',
  guardianName: '김영희',
  guardianPhone: '010-1234-5678',
};

/**
 * Kids Mode 사용자
 */
export const kidsUser: MockUser = {
  name: '박민수',
  email: 'minsu@example.com',
  age: 8,
  height: 130,
  weight: 28,
  birthDate: '2016-05-20',
  address: '경기도 성남시 분당구',
  guardianName: '박지영',
  guardianPhone: '010-9876-5432',
};

/**
 * 청소년 사용자
 */
export const teenUser: MockUser = {
  name: '이지훈',
  email: 'jihoon@example.com',
  age: 15,
  height: 165,
  weight: 55,
  birthDate: '2009-09-10',
  address: '부산광역시 해운대구',
  guardianName: '이미라',
  guardianPhone: '010-5555-6666',
};

/**
 * 저체중 사용자
 */
export const underweightUser: MockUser = {
  name: '최유나',
  email: 'yuna@example.com',
  age: 12,
  height: 150,
  weight: 35,
  birthDate: '2012-11-25',
  address: '대구광역시 수성구',
  guardianName: '최현주',
  guardianPhone: '010-7777-8888',
};

/**
 * 과체중 사용자
 */
export const overweightUser: MockUser = {
  name: '정우진',
  email: 'woojin@example.com',
  age: 11,
  height: 145,
  weight: 50,
  birthDate: '2013-07-08',
  address: '인천광역시 남동구',
  guardianName: '정수미',
  guardianPhone: '010-3333-4444',
};

/**
 * 모든 Mock 사용자 배열
 */
export const mockUsers: MockUser[] = [
  defaultUser,
  kidsUser,
  teenUser,
  underweightUser,
  overweightUser,
];

/**
 * 랜덤 사용자 생성
 */
export const createRandomUser = (): MockUser => {
  const names = ['김철수', '박민수', '이지훈', '최유나', '정우진'];
  const ages = [8, 9, 10, 11, 12, 13, 14, 15];
  const heights = [120, 130, 140, 150, 160, 165, 170];
  const weights = [25, 30, 35, 40, 45, 50, 55];

  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomAge = ages[Math.floor(Math.random() * ages.length)];
  const randomHeight = heights[Math.floor(Math.random() * heights.length)];
  const randomWeight = weights[Math.floor(Math.random() * weights.length)];

  const year = new Date().getFullYear() - randomAge;
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

  return {
    name: randomName,
    email: `${randomName.toLowerCase()}@example.com`,
    age: randomAge,
    height: randomHeight,
    weight: randomWeight,
    birthDate: `${year}-${month}-${day}`,
    address: '서울특별시 강남구',
    guardianName: '보호자',
    guardianPhone: '010-0000-0000',
  };
};
