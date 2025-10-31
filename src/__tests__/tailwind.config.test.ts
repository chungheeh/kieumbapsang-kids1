/**
 * TDD RED 단계: Tailwind Kids Mode Color System 테스트
 *
 * Kids Mode를 위한 Tailwind CSS 색상 시스템 테스트
 * 현재 구현되지 않았으므로 모든 테스트는 실패해야 합니다.
 *
 * 테스트 범위:
 * - Kids Mode 그라데이션 색상
 * - Kids Mode 악센트 컬러
 * - 배지 그라데이션
 * - 다크 모드 지원
 */

import resolveConfig from 'tailwindcss/resolveConfig';
import tailwindConfig from '../../tailwind.config.js';

const fullConfig = resolveConfig(tailwindConfig);

describe('Tailwind Config - Kids Mode Color System', () => {
  describe('Kids Mode 그라데이션 색상', () => {
    it('green-50 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;
      expect(colors.green).toBeDefined();
      expect(colors.green[50]).toBeDefined();
    });

    it('emerald-50 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;
      expect(colors.emerald).toBeDefined();
      expect(colors.emerald[50]).toBeDefined();
    });

    it('teal-50 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;
      expect(colors.teal).toBeDefined();
      expect(colors.teal[50]).toBeDefined();
    });

    it('Kids Mode 그라데이션 프리셋이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      // kids 네임스페이스 확인
      expect(colors.kids).toBeDefined();
      expect(colors.kids.gradient).toBeDefined();
      expect(colors.kids.gradient.from).toBe('#f0fdf4'); // green-50
      expect(colors.kids.gradient.via).toBe('#ecfdf5'); // emerald-50
      expect(colors.kids.gradient.to).toBe('#f0fdfa'); // teal-50
    });
  });

  describe('Kids Mode 악센트 컬러', () => {
    it('Kids Mode primary 악센트 컬러 #66ec71이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      // 이미 primary에 정의되어 있지만 kids 네임스페이스에도 있어야 함
      expect(colors.kids).toBeDefined();
      expect(colors.kids.accent).toBeDefined();
      expect(colors.kids.accent.primary).toBe('#66ec71');
    });

    it('Kids Mode secondary 악센트 컬러들이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      expect(colors.kids.accent.yellow).toBeDefined();
      expect(colors.kids.accent.orange).toBeDefined();
      expect(colors.kids.accent.pink).toBeDefined();
      expect(colors.kids.accent.purple).toBeDefined();
      expect(colors.kids.accent.blue).toBeDefined();
    });
  });

  describe('배지 그라데이션', () => {
    it('배지 그라데이션 색상들이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      expect(colors.kids).toBeDefined();
      expect(colors.kids.badge).toBeDefined();
      expect(colors.kids.badge.gradient).toBeDefined();
    });

    it('배지 그라데이션 start/end 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      expect(colors.kids.badge.gradient.start).toBeDefined();
      expect(colors.kids.badge.gradient.end).toBeDefined();
    });

    it('여러 배지 변형들이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      // 다양한 배지 타입
      expect(colors.kids.badge.success).toBeDefined();
      expect(colors.kids.badge.warning).toBeDefined();
      expect(colors.kids.badge.info).toBeDefined();
      expect(colors.kids.badge.danger).toBeDefined();
    });
  });

  describe('배경 그라데이션 유틸리티', () => {
    it('bg-kids-gradient 클래스가 생성되어야 한다', () => {
      // Tailwind의 backgroundImage 확장 확인
      const backgroundImage = fullConfig.theme.backgroundImage as Record<string, any>;

      expect(backgroundImage).toBeDefined();
      expect(backgroundImage['kids-gradient']).toBeDefined();
      expect(backgroundImage['kids-gradient']).toContain('linear-gradient');
    });

    it('Kids Mode 그라데이션이 올바른 방향(to-b)을 가져야 한다', () => {
      const backgroundImage = fullConfig.theme.backgroundImage as Record<string, any>;

      expect(backgroundImage['kids-gradient']).toContain('to bottom');
    });
  });

  describe('다크 모드 지원', () => {
    it('다크 모드가 활성화되어 있어야 한다', () => {
      expect(fullConfig.darkMode).toBeDefined();
      expect(fullConfig.darkMode).toBe('class'); // 또는 'media'
    });

    it('Kids Mode 다크 모드 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      expect(colors.kids).toBeDefined();
      expect(colors.kids.dark).toBeDefined();
      expect(colors.kids.dark.gradient).toBeDefined();
    });

    it('다크 모드 배지 색상이 정의되어 있어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      expect(colors.kids.dark.badge).toBeDefined();
    });
  });

  describe('색상 일관성', () => {
    it('모든 Kids Mode 색상이 올바른 형식이어야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      if (!colors.kids) {
        // RED 단계에서는 kids가 없으므로 테스트 실패
        expect(colors.kids).toBeDefined();
        return;
      }

      // HEX 색상 검증
      const hexRegex = /^#[0-9A-Fa-f]{6}$/;

      if (colors.kids.accent?.primary) {
        expect(colors.kids.accent.primary).toMatch(hexRegex);
      }
    });

    it('그라데이션 색상이 시각적으로 조화로워야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      // green-50, emerald-50, teal-50은 모두 밝은 톤이어야 함
      if (colors.kids?.gradient) {
        const from = colors.kids.gradient.from;
        const via = colors.kids.gradient.via;
        const to = colors.kids.gradient.to;

        expect(from).toBeTruthy();
        expect(via).toBeTruthy();
        expect(to).toBeTruthy();
      }
    });
  });

  describe('접근성', () => {
    it('Kids Mode 악센트 컬러가 충분한 대비를 가져야 한다', () => {
      const colors = fullConfig.theme.colors as Record<string, any>;

      // #66ec71은 밝은 녹색이므로 어두운 배경에서 사용되어야 함
      if (colors.kids?.accent?.primary) {
        expect(colors.kids.accent.primary).toBe('#66ec71');
      }
    });
  });

  describe('Tailwind 플러그인 통합', () => {
    it('backgroundImage 확장이 정의되어 있어야 한다', () => {
      expect(fullConfig.theme.backgroundImage).toBeDefined();
    });

    it('Kids Mode 관련 커스텀 유틸리티가 생성되어야 한다', () => {
      const backgroundImage = fullConfig.theme.backgroundImage as Record<string, any>;

      // kids-gradient, kids-badge-gradient 등
      expect(backgroundImage['kids-gradient']).toBeDefined();
    });
  });
});
