/**
 * ChildHeader 컴포넌트 (시안 기반)
 *
 * Kids Mode 전용 헤더 컴포넌트
 *
 * **시안 디자인 스펙:**
 * - 그라데이션 배경: from-green-400 via-emerald-400 to-teal-400
 * - 아바타: w-12 h-12 border-4 border-white
 * - 인사말: "안녕! 👋" (고정)
 * - 이름: "사용자명야" (님 제거)
 * - 모드 전환 버튼: LayoutGrid 아이콘
 */

import React, { useState, useCallback } from 'react';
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
  // 시안: adventurer 스타일 사용
  const encodedName = encodeURIComponent(userName);
  return `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodedName}`;
};

/**
 * 고정 인사말 (시안 기준)
 */
const GREETING = '안녕! 👋';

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
  const avatarUrl = generateAvatarUrl(userName);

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
    <>
      <header
        className={`bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 p-4 text-white ${className || ''}`}
        role="banner"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            {/* 아바타 + 인사말 */}
            <div className="flex items-center gap-3">
              <img
                src={avatarUrl}
                alt={`${userName} 아바타`}
                className="w-12 h-12 rounded-full border-4 border-white"
              />
              <div>
                <p className="text-white/90 text-sm">{GREETING}</p>
                <h2 className="text-white">{userName}야</h2>
              </div>
            </div>

            {/* 모드 전환 아이콘 버튼 */}
            <button
              onClick={handleSwitchMode}
              className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-400"
              type="button"
              aria-label="모드 전환"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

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
    </>
  );
};
