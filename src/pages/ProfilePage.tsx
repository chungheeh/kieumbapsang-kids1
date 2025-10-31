/**
 * ProfilePage 컴포넌트
 *
 * Kids Mode 내정보 페이지
 *
 * **시안 디자인 스펙:**
 * - 프로필 카드 (이름, 나이, 키, 체중, BMI)
 * - 보호자 정보
 * - 내 활동 통계
 * - 설정 메뉴
 * - 도움말 메뉴
 * - 로그아웃 버튼
 */

import { Card } from '../components/ui/card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import {
  User,
  ChevronRight,
  Settings,
  Shield,
  HelpCircle,
  MessageSquare,
  Phone,
  LogOut,
  Trophy,
  TrendingUp,
  Flame,
} from 'lucide-react';

/**
 * ProfilePage Props 인터페이스
 */
interface ProfilePageProps {
  onLogout?: () => void;
}

/**
 * ProfilePage 컴포넌트
 *
 * Kids Mode에서 사용자의 프로필 정보와 설정을 관리하는 페이지입니다.
 *
 * @param {ProfilePageProps} props - 컴포넌트 props
 * @param {() => void} props.onLogout - 로그아웃 콜백 함수
 * @returns {React.ReactElement} ProfilePage UI
 *
 * @example
 * ```tsx
 * <ProfilePage onLogout={() => console.log('로그아웃')} />
 * ```
 */
export function ProfilePage({ onLogout }: ProfilePageProps) {
  // 사용자 정보
  const name = '김민수';
  const age = 12;
  const height = 145;
  const weight = 38;
  const badges = 12;

  // 보호자 정보
  const guardianName = '김은정';
  const guardianRelation = '엄마';
  const guardianPhone = '010-1234-5678';

  // 활동 정보
  const mealRecords = 42;
  const streakDays = 5;

  // BMI 계산
  const calculateBMI = () => {
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    return bmi.toFixed(1);
  };

  const bmi = calculateBMI();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900 mb-2">내 정보</h1>
        <p className="text-gray-600">프로필과 설정을 관리해요</p>
      </div>

      {/* Profile Card */}
      <Card className="p-6 border-2 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="flex items-start gap-4">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="text-2xl">
              {name.substring(0, 1)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-gray-900">{name}</h2>
              <Badge variant="secondary" className="text-xs">
                {age}살
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <span>배지 {badges}개</span>
            </div>
          </div>
        </div>

        {/* 신체 정보 그리드 */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">키</p>
            <p className="text-lg font-bold text-gray-900">{height}cm</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">체중</p>
            <p className="text-lg font-bold text-gray-900">{weight}kg</p>
          </div>
          <div className="bg-white rounded-lg p-3 border border-gray-200">
            <p className="text-xs text-gray-500 mb-1">BMI</p>
            <p className="text-lg font-bold text-gray-900">{bmi}</p>
          </div>
        </div>
      </Card>

      {/* 보호자 정보 */}
      <Card className="p-6 border-2">
        <h3 className="text-gray-900 mb-4">보호자 정보</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <User className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">이름</p>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-900">{guardianName}</p>
                <Badge variant="secondary" className="text-xs">
                  {guardianRelation}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">전화번호</p>
              <p className="font-semibold text-gray-900">{guardianPhone}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* 내 활동 */}
      <Card className="p-6 border-2 bg-gradient-to-br from-orange-50 to-yellow-50">
        <h3 className="text-gray-900 mb-4">📊 내 활동</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{mealRecords}</p>
              <p className="text-sm text-gray-600">식사 기록</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{streakDays}</p>
              <p className="text-sm text-gray-600">연속 일수</p>
            </div>
          </div>
        </div>
      </Card>

      {/* 설정 */}
      <Card className="p-6 border-2">
        <h3 className="text-gray-900 mb-4">설정</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">개인정보 설정</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">계정 보안</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </Card>

      {/* 도움말 */}
      <Card className="p-6 border-2">
        <h3 className="text-gray-900 mb-4">❓ 도움말</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">자주 묻는 질문</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">문의하기</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">고객센터</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </Card>

      {/* 로그아웃 버튼 */}
      <Button
        variant="outline"
        className="w-full h-12 border-2 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
        onClick={onLogout}
      >
        <LogOut className="w-5 h-5 mr-2" />
        로그아웃
      </Button>
    </div>
  );
}
