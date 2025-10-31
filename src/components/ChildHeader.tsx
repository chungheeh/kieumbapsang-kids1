/**
 * TDD GREEN 단계: ChildHeader 컴포넌트
 *
 * Kids Mode 전용 헤더 컴포넌트
 * Dicebear 아바타, 친근한 인사말, 모드 전환 버튼, 그라데이션 배경 포함
 */

import React, { useState, useCallback, useMemo } from 'react';
import { useModeStore } from '@/stores/useModeStore';
import { ConfirmDialog } from './ui/ConfirmDialog';

/**
 * ChildHeader Props 인터페이스
 */
export interface ChildHeaderProps {
  /**
   * 사용자 이름 (필수)
   */
  userName: string;

  /**
   * 추가 CSS 클래스명 (선택적)
   */
  className?: string;
}

/**
 * Dicebear API를 사용하여 아바타 URL 생성
 *
 * @param userName - 사용자 이름 (시드로 사용)
 * @returns Dicebear 아바타 이미지 URL
 */
const generateAvatarUrl = (userName: string): string => {
  // Dicebear API - thumbs 스타일 사용
  const encodedName = encodeURIComponent(userName);
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodedName}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
};

/**
 * 친근한 인사말 배열
 */
const GREETINGS = [
  '안녕! 👋',
  '반가워! 🌟',
  '좋은 하루! ✨',
  '화이팅! 💚',
  '오늘도 힘내! 🎉',
] as const;

/**
 * 랜덤 인사말 선택
 */
const getRandomGreeting = (): string => {
  return GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
};

/**
 * ChildHeader 컴포넌트
 *
 * Kids Mode에서 사용되는 헤더로 다음 요소를 포함합니다:
 * - Dicebear 아바타
 * - 친근한 인사말 + 사용자 이름
 * - 기본 모드로 전환 버튼
 * - Kids Mode 그라데이션 배경
 *
 * @param {ChildHeaderProps} props - 컴포넌트 속성
 * @returns {React.ReactElement} ChildHeader UI
 *
 * @example
 * ```tsx
 * <ChildHeader userName="철수" />
 * ```
 */
export const ChildHeader: React.FC<ChildHeaderProps> = ({ userName, className }) => {
  const { toggleMode } = useModeStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  /**
   * 아바타 URL (userName 기반)
   */
  const avatarUrl = useMemo(() => generateAvatarUrl(userName), [userName]);

  /**
   * 랜덤 인사말 (컴포넌트 마운트 시 한 번만 선택)
   */
  const greeting = useMemo(() => getRandomGreeting(), []);

  /**
   * 모드 전환 버튼 클릭 핸들러
   */
  const handleSwitchMode = useCallback(() => {
    setIsDialogOpen(true);
  }, []);

  /**
   * 모드 전환 확인 핸들러
   */
  const handleConfirm = useCallback(() => {
    toggleMode();
  }, [toggleMode]);

  /**
   * 취소 핸들러
   */
  const handleCancel = useCallback(() => {
    // 다이얼로그만 닫힘
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-kids-gradient z-50 ${className || ''}`}
      role="banner"
    >
      <div className="px-4 py-4 flex items-center justify-between max-w-6xl mx-auto">
        {/* 아바타 + 인사말 */}
        <div className="flex items-center gap-3">
          <img
            src={avatarUrl}
            alt={`${userName} 아바타`}
            className="w-16 h-16 rounded-full bg-white shadow-md"
          />
          <div>
            <p className="text-xl font-bold text-neutral-900">
              {greeting}
            </p>
            <p className="text-2xl font-bold text-kids-accent-primary">
              {userName}님
            </p>
          </div>
        </div>

        {/* 기본 모드로 전환 버튼 */}
        <button
          onClick={handleSwitchMode}
          className="px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all font-semibold text-neutral-900"
          type="button"
        >
          기본 모드로
        </button>
      </div>

      {/* 모드 전환 확인 다이얼로그 */}
      <ConfirmDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="모드 변경"
        description="Kids Mode에서 기본 모드로 변경하시겠습니까?"
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="변경"
        cancelText="취소"
      />
    </header>
  );
};
