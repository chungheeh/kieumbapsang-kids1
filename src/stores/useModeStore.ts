/**
 * TDD GREEN 단계: Mode State Store 구현
 *
 * Zustand를 사용한 Kids Mode 상태 관리 Store
 * - isKidsMode: 현재 모드 상태
 * - setKidsMode: 모드 변경 함수
 * - toggleMode: 모드 토글 함수
 * - localStorage 연동 (persistence)
 */

import { create } from 'zustand';

// 로컬스토리지 키
const STORAGE_KEY = 'mode';

// ModeState 인터페이스
interface ModeState {
  isKidsMode: boolean;
  setKidsMode: (value: boolean) => void;
  toggleMode: () => void;
}

/**
 * localStorage에서 초기 상태 로드
 */
const loadInitialState = (): boolean => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      const parsed = JSON.parse(savedState);
      return parsed.isKidsMode ?? false;
    }
  } catch (error) {
    // localStorage 접근 실패 또는 JSON 파싱 에러 시 기본값 반환
    console.warn('Failed to load mode state from localStorage:', error);
  }
  return false; // 기본값: Kids Mode 비활성화
};

/**
 * localStorage에 상태 저장
 */
const saveToStorage = (isKidsMode: boolean): void => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ isKidsMode })
    );
  } catch (error) {
    // localStorage 저장 실패 시 경고만 표시 (상태는 유지)
    console.warn('Failed to save mode state to localStorage:', error);
  }
};

/**
 * Zustand Store: useModeStore
 *
 * 전역 모드 상태 관리 (Kids Mode / Default Mode)
 */
export const useModeStore = create<ModeState>((set) => ({
  // 초기 상태: localStorage에서 로드
  isKidsMode: loadInitialState(),

  // Kids Mode 설정 함수
  setKidsMode: (value: boolean) => {
    set({ isKidsMode: value });
    saveToStorage(value);
  },

  // 모드 토글 함수
  toggleMode: () => {
    set((state) => {
      const newMode = !state.isKidsMode;
      saveToStorage(newMode);
      return { isKidsMode: newMode };
    });
  },
}));
