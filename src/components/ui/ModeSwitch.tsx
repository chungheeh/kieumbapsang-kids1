/**
 * TDD GREEN 단계: Mode Switch 컴포넌트
 *
 * @radix-ui/react-switch 기반 모드 전환 스위치
 */

import React, { useState } from 'react';
import * as Switch from '@radix-ui/react-switch';
import { useModeStore } from '@/stores/useModeStore';
import { ConfirmDialog } from './ConfirmDialog';

export interface ModeSwitchProps {
  className?: string;
}

/**
 * Mode Switch 컴포넌트
 *
 * Kids Mode와 Default Mode를 전환하는 스위치입니다.
 * 모드 변경 시 확인 다이얼로그를 표시하고, 사용자가 확인하면 모드를 변경합니다.
 *
 * @param {string} className - 추가 CSS 클래스
 *
 * @example
 * ```tsx
 * <ModeSwitch />
 * ```
 */
export const ModeSwitch: React.FC<ModeSwitchProps> = ({ className }) => {
  const { isKidsMode, setKidsMode } = useModeStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [pendingMode, setPendingMode] = useState<boolean | null>(null);

  const handleSwitchChange = (checked: boolean) => {
    // 모드 변경 의도를 저장하고 다이얼로그 표시
    setPendingMode(checked);
    setIsDialogOpen(true);
  };

  const handleConfirm = () => {
    if (pendingMode !== null) {
      setKidsMode(pendingMode);
    }
    setPendingMode(null);
  };

  const handleCancel = () => {
    setPendingMode(null);
  };

  const targetMode = pendingMode !== null ? pendingMode : isKidsMode;
  const targetModeName = targetMode ? 'Kids Mode' : '기본 모드';

  return (
    <div className={className}>
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">모드 전환</h3>
            <p className="text-sm text-gray-600">
              현재 모드: <span className="font-medium">{isKidsMode ? 'Kids Mode (키즈 모드)' : '기본 모드 (Default Mode)'}</span>
            </p>
          </div>

          <Switch.Root
            checked={isKidsMode}
            onCheckedChange={handleSwitchChange}
            className="w-14 h-8 rounded-full bg-gray-200 data-[state=checked]:bg-primary transition-colors relative cursor-pointer"
            aria-label="모드 전환 스위치"
          >
            <Switch.Thumb className="block w-6 h-6 bg-white rounded-full transition-transform translate-x-1 data-[state=checked]:translate-x-7 shadow-md" />
          </Switch.Root>
        </div>
      </div>

      <ConfirmDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="모드 변경"
        description={`정말 ${targetModeName}(으)로 변경하시겠습니까?`}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        confirmText="변경"
        cancelText="취소"
      />
    </div>
  );
};
