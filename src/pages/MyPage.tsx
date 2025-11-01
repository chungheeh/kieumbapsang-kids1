/**
 * MyPage 컴포넌트 (Kids Mode)
 *
 * Kids Mode 마이페이지
 *
 * **Kids Mode 기능:**
 * - 큰 아바타 표시
 * - 간단한 사용자 정보
 * - 업적/배지 시스템
 * - 모드 전환 기능
 * - 로그아웃 (부모 확인 모달)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/badge';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import {
  User,
  Edit,
  LogOut,
  Award,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Heart,
  Shield,
} from 'lucide-react';
import { useGoogleAuth } from '../hooks/useGoogleAuth';
import { useUser } from '../contexts/UserContext';
import { AccountInfo } from '../features/mypage/components/AccountInfo';

/**
 * 배지 정보 인터페이스
 */
interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  earned: boolean;
  color: string;
}

/**
 * 업적 배지 목록
 */
const badges: BadgeItem[] = [
  {
    id: '1',
    name: '첫 식사',
    description: '첫 번째 식사 기록',
    icon: Star,
    earned: true,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    id: '2',
    name: '연속 기록 7일',
    description: '7일 연속 식사 기록',
    icon: Target,
    earned: true,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: '3',
    name: '영양왕',
    description: '영양 균형 달성',
    icon: Award,
    earned: false,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: '4',
    name: '건강 지킴이',
    description: '한 달 꾸준히 식사',
    icon: Heart,
    earned: false,
    color: 'bg-pink-100 text-pink-600',
  },
];

export const MyPage: React.FC = () => {
  const { logout } = useGoogleAuth();
  const { userInfo } = useUser();
  const navigate = useNavigate();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isKidsMode, setIsKidsMode] = useState(true);

  /**
   * 로그아웃 확인 모달 열기
   */
  const handleLogoutClick = () => {
    setIsLogoutModalOpen(true);
  };

  /**
   * 로그아웃 확인
   */
  const handleLogoutConfirm = () => {
    setIsLogoutModalOpen(false);
    logout();
  };

  /**
   * 로그아웃 취소
   */
  const handleLogoutCancel = () => {
    setIsLogoutModalOpen(false);
  };

  /**
   * 모드 전환
   */
  const handleModeSwitch = () => {
    setIsKidsMode(!isKidsMode);
  };

  /**
   * 프로필 수정 토글
   */
  const handleEditToggle = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      {/* 헤더 */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">마이페이지</h1>
        <Button
          variant="outline"
          size="sm"
          onClick={handleModeSwitch}
          className="flex items-center gap-2"
        >
          <Shield className="w-4 h-4" />
          {isKidsMode ? '일반 모드로 전환' : '키즈 모드로 전환'}
        </Button>
      </div>

      {/* 프로필 카드 */}
      <Card className="p-6 border-2 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="flex items-center gap-4 mb-4">
          {/* 아바타 */}
          <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-12 h-12 text-white" />
          </div>

          {/* 사용자 정보 */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">
              {userInfo.name || '테스트 사용자'}
            </h2>
            <div className="space-y-1 text-sm text-gray-600">
              <p>{userInfo.age || '10'}세</p>
              <p>
                {parseFloat(userInfo.height || '140').toFixed(1)}cm /{' '}
                {parseFloat(userInfo.weight || '35').toFixed(1)}kg
              </p>
            </div>
          </div>

          {/* 수정 버튼 */}
          <Button
            size="icon"
            variant="ghost"
            onClick={handleEditToggle}
            className="flex-shrink-0"
            data-testid="edit-profile-button"
          >
            <Edit className="w-5 h-5" />
          </Button>
        </div>

        {/* 로그아웃 버튼 */}
        <Button
          className="w-full bg-red-500 hover:bg-red-600 text-white h-12"
          onClick={handleLogoutClick}
        >
          <LogOut className="w-5 h-5 mr-2" />
          로그아웃
        </Button>
      </Card>

      {/* 프로필 수정 영역 */}
      {isEditMode && (
        <Card className="p-0 border-2">
          <AccountInfo />
        </Card>
      )}

      {/* 업적 및 배지 */}
      <Card className="p-6 border-2">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-bold text-gray-900">나의 배지</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-xl border-2 ${
                badge.earned
                  ? 'bg-white border-gray-200'
                  : 'bg-gray-50 border-gray-100 opacity-50'
              }`}
              data-testid="badge"
            >
              <div
                className={`w-12 h-12 ${badge.color} rounded-full flex items-center justify-center mb-2`}
              >
                <badge.icon className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">{badge.name}</h4>
              <p className="text-xs text-gray-600">{badge.description}</p>
              {badge.earned && (
                <Badge className="mt-2 bg-green-100 text-green-700 text-xs">달성!</Badge>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* 성장 기록 요약 */}
      <Card className="p-6 border-2 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-bold text-gray-900">이번 주 기록</h3>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">5</p>
            <p className="text-sm text-gray-600">식사 기록</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">85%</p>
            <p className="text-sm text-gray-600">영양 달성</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">2</p>
            <p className="text-sm text-gray-600">새 배지</p>
          </div>
        </div>
      </Card>

      {/* 로그아웃 확인 모달 */}
      <ConfirmModal
        isOpen={isLogoutModalOpen}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
        title="보호자 확인"
        message="정말 로그아웃하시겠어요? 보호자에게 확인받으세요."
        confirmText="로그아웃하기"
        cancelText="취소"
      />
    </div>
  );
};
