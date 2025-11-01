/**
 * ChildHeader 컴포넌트
 *
 * Kids Mode 전용 헤더 컴포넌트
 * - Dicebear API를 사용한 귀여운 아바타
 * - 친근한 인사말 + 이모지
 * - 모드 전환 버튼 (기본 모드로 전환)
 * - 밝은 그라데이션 배경
 * - 큰 타이포그래피로 가독성 향상
 */

import React, { useState, useCallback, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/Button';
import { LayoutGrid } from 'lucide-react';
import { useModeStore } from '../stores/useModeStore';
import { useUser } from '../contexts/UserContext';
import { ConfirmDialog } from './ui/ConfirmDialog';

/** 다이얼로그 텍스트 상수 */
const DIALOG_TEXT = {
  TITLE: '기본 모드로 변경',
  DESCRIPTION: '밝고 재미있는 키즈 모드를 종료하고\n심플한 기본 모드로 변경하시겠어요?',
  CONFIRM: '변경하기',
  CANCEL: '취소',
} as const;

/** UI 텍스트 상수 */
const UI_TEXT = {
  GREETING: '안녕! 👋',
  MODE_SWITCH_ARIA: '기본 모드로 변경',
} as const;

/** ChildHeader Props 인터페이스 */
export interface ChildHeaderProps {
  /**
   * 추가 CSS 클래스명
   * @example "shadow-xl"
   */
  className?: string;
}

/**
 * ChildHeader 컴포넌트
 *
 * Kids Mode에서 사용되는 헤더 컴포넌트로 다음 요소를 포함합니다:
 * - 사용자 아바타 (Dicebear API)
 * - 친근한 인사말 ("안녕! 👋 {이름}야/이")
 * - 기본 모드 전환 버튼 (LayoutGrid 아이콘)
 * - 밝은 그라데이션 배경
 *
 * **주요 기능:**
 * - UserContext에서 사용자 이름 가져오기
 * - Dicebear API로 개인화된 아바타 생성
 * - 모드 전환 버튼 클릭 시 확인 다이얼로그 표시
 * - 확인 시 Kids Mode → Default Mode 전환
 *
 * @param {ChildHeaderProps} props - 컴포넌트 속성
 * @returns {React.ReactElement} ChildHeader UI
 *
 * @example
 * ```tsx
 * <ChildHeader />
 * ```
 */
export const ChildHeader: React.FC<ChildHeaderProps> = ({ className }) => {
  const { toggleMode } = useModeStore();
  const { userInfo } = useUser();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  /**
   * 사용자 이름 또는 기본값
   * 성을 제외하고 이름만 표시 (예: 신짱구 → 짱구)
   */
  const fullName = userInfo.name || '친구';
  const userName = fullName.length > 1 ? fullName.substring(1) : fullName;

  /**
   * 한국어 조사 결정 (야/이)
   * 받침이 있으면 "이", 없으면 "야"
   */
  const getPostposition = useCallback((name: string): string => {
    if (!name || name.length === 0) return '야';

    const lastChar = name.charCodeAt(name.length - 1);

    // 한글 유니코드 범위 체크: 0xAC00 ~ 0xD7A3
    if (lastChar < 0xAC00 || lastChar > 0xD7A3) {
      // 한글이 아닌 경우 기본값
      return '야';
    }

    // 받침 검사: (charCode - 0xAC00) % 28
    // 0이면 받침 없음, 0이 아니면 받침 있음
    const jongseongIndex = (lastChar - 0xAC00) % 28;
    return jongseongIndex !== 0 ? '이' : '야';
  }, []);

  /**
   * 인사말 텍스트
   */
  const greetingText = useMemo(
    () => `${userName}${getPostposition(userName)}`,
    [userName, getPostposition]
  );

  /**
   * Dicebear 아바타 URL
   * seed에 사용자 이름을 사용하여 일관된 아바타 생성
   */
  const avatarUrl = useMemo(
    () => `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(userName)}`,
    [userName]
  );

  /**
   * 아바타 fallback 텍스트 (이름의 첫 글자)
   */
  const avatarFallback = useMemo(
    () => userName.charAt(0) || '😊',
    [userName]
  );

  /**
   * 모드 전환 버튼 클릭 핸들러
   * 확인 다이얼로그를 표시합니다.
   */
  const handleModeToggle = useCallback(() => {
    setIsDialogOpen(true);
  }, []);

  /**
   * 모드 전환 확인 핸들러
   * toggleMode를 호출하여 기본 모드로 전환합니다.
   */
  const handleConfirm = useCallback(() => {
    toggleMode();
  }, [toggleMode]);

  /**
   * 모드 전환 취소 핸들러
   */
  const handleCancel = useCallback(() => {
    // 다이얼로그만 닫힘, onOpenChange가 처리
  }, []);

  return (
    <>
      <header
        className={`bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 p-4 text-white ${className || ''}`}
        role="banner"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            {/* 왼쪽: 아바타 + 인사말 */}
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-4 border-white shadow-md">
                <AvatarImage
                  src={avatarUrl}
                  alt={`${userName}의 아바타`}
                />
                <AvatarFallback>{avatarFallback}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  {UI_TEXT.GREETING}
                </p>
                <h2 className="text-white text-lg font-bold">
                  {greetingText}
                </h2>
              </div>
            </div>

            {/* 오른쪽: 모드 전환 버튼 */}
            <div className="flex items-center gap-3">
              <Button
                size="icon"
                variant="ghost"
                className="text-white hover:bg-white/20 hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                onClick={handleModeToggle}
                aria-label={UI_TEXT.MODE_SWITCH_ARIA}
              >
                <LayoutGrid className="w-5 h-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 모드 전환 확인 다이얼로그 */}
      <ConfirmDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title={DIALOG_TEXT.TITLE}
        description={DIALOG_TEXT.DESCRIPTION}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText={DIALOG_TEXT.CONFIRM}
        cancelText={DIALOG_TEXT.CANCEL}
      />
    </>
  );
};
