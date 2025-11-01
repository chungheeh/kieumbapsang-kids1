/**
 * utils.js 유틸리티 함수 테스트
 *
 * 테스트 범위:
 * - formatDate: 날짜 포맷팅
 * - formatNumber: 숫자 포맷팅
 * - formatNutrient: 영양소 단위 포맷팅
 * - formatCalories: 칼로리 포맷팅
 * - cn: className 조합 유틸리티
 * - storage: localStorage wrapper
 */

import {
  formatDate,
  formatNumber,
  formatNutrient,
  formatCalories,
  cn,
  storage,
} from '../utils.js';

describe('utils', () => {
  describe('formatDate', () => {
    it('유효한 ISO 날짜를 기본 포맷으로 변환해야 한다', () => {
      const result = formatDate('2024-01-15');
      expect(result).toBe('2024년 01월 15일');
    });

    it('유효한 ISO 날짜를 커스텀 포맷으로 변환해야 한다', () => {
      const result = formatDate('2024-01-15', 'yyyy-MM-dd');
      expect(result).toBe('2024-01-15');
    });

    it('다른 커스텀 포맷을 지원해야 한다', () => {
      const result = formatDate('2024-01-15', 'MM/dd/yyyy');
      expect(result).toBe('01/15/2024');
    });

    it('잘못된 날짜 형식이면 원본을 반환해야 한다', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = formatDate('invalid-date');
      expect(result).toBe('invalid-date');
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });

    it('빈 문자열이면 원본을 반환해야 한다', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = formatDate('');
      expect(result).toBe('');

      consoleSpy.mockRestore();
    });
  });

  describe('formatNumber', () => {
    it('정수를 포맷팅해야 한다', () => {
      const result = formatNumber(1234);
      expect(result).toBe('1,234');
    });

    it('소수를 포맷팅해야 한다', () => {
      const result = formatNumber(1234.56);
      expect(result).toBe('1,234.56');
    });

    it('음수를 포맷팅해야 한다', () => {
      const result = formatNumber(-1234);
      expect(result).toBe('-1,234');
    });

    it('0을 포맷팅해야 한다', () => {
      const result = formatNumber(0);
      expect(result).toBe('0');
    });

    it('큰 숫자를 천 단위 구분으로 포맷팅해야 한다', () => {
      const result = formatNumber(1234567);
      expect(result).toBe('1,234,567');
    });
  });

  describe('formatNutrient', () => {
    it('기본 단위(g)로 포맷팅해야 한다', () => {
      const result = formatNutrient(50);
      expect(result).toBe('50g');
    });

    it('커스텀 단위로 포맷팅해야 한다', () => {
      const result = formatNutrient(100, 'mg');
      expect(result).toBe('100mg');
    });

    it('다른 커스텀 단위를 지원해야 한다', () => {
      const result = formatNutrient(2.5, 'L');
      expect(result).toBe('2.5L');
    });
  });

  describe('formatCalories', () => {
    it('칼로리를 kcal 단위로 포맷팅해야 한다', () => {
      const result = formatCalories(1500);
      expect(result).toBe('1,500 kcal');
    });

    it('작은 칼로리 값을 포맷팅해야 한다', () => {
      const result = formatCalories(250);
      expect(result).toBe('250 kcal');
    });

    it('큰 칼로리 값을 천 단위 구분으로 포맷팅해야 한다', () => {
      const result = formatCalories(2500);
      expect(result).toBe('2,500 kcal');
    });
  });

  describe('cn', () => {
    it('단일 문자열을 반환해야 한다', () => {
      const result = cn('foo');
      expect(result).toBe('foo');
    });

    it('여러 문자열을 공백으로 구분하여 반환해야 한다', () => {
      const result = cn('foo', 'bar', 'baz');
      expect(result).toBe('foo bar baz');
    });

    it('객체의 truthy 키만 반환해야 한다', () => {
      const result = cn({ foo: true, bar: false, baz: true });
      expect(result).toBe('foo baz');
    });

    it('문자열과 객체를 혼합하여 처리해야 한다', () => {
      const result = cn('foo', { bar: true, qux: false }, 'baz');
      expect(result).toBe('foo bar baz');
    });

    it('falsy 값을 필터링해야 한다', () => {
      const result = cn('foo', null, undefined, false, 0, '', 'bar');
      expect(result).toBe('foo bar');
    });

    it('빈 입력은 빈 문자열을 반환해야 한다', () => {
      const result = cn();
      expect(result).toBe('');
    });

    it('모든 falsy 값이면 빈 문자열을 반환해야 한다', () => {
      const result = cn(null, undefined, false);
      expect(result).toBe('');
    });

    it('중첩된 객체를 처리해야 한다', () => {
      const result = cn({ foo: true, bar: { nested: true } });
      expect(result).toContain('foo');
    });
  });

  describe('storage', () => {
    beforeEach(() => {
      // localStorage mock 초기화
      localStorage.clear();
      jest.clearAllMocks();
    });

    describe('get', () => {
      it('저장된 값을 가져와야 한다', () => {
        const testData = { name: 'test', value: 123 };
        localStorage.setItem('testKey', JSON.stringify(testData));

        const result = storage.get('testKey');
        expect(result).toEqual(testData);
      });

      it('존재하지 않는 키는 기본값을 반환해야 한다', () => {
        const defaultValue = { default: true };
        const result = storage.get('nonExistent', defaultValue);
        expect(result).toEqual(defaultValue);
      });

      it('기본값이 없으면 undefined를 반환해야 한다', () => {
        const result = storage.get('nonExistent');
        expect(result).toBeUndefined();
      });

      it('JSON parse 에러 시 기본값을 반환해야 한다', () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

        // 잘못된 JSON 문자열 저장
        localStorage.setItem('invalidJson', 'not-a-json');

        const defaultValue = { error: true };
        const result = storage.get('invalidJson', defaultValue);
        expect(result).toEqual(defaultValue);
        expect(consoleSpy).toHaveBeenCalled();

        consoleSpy.mockRestore();
      });
    });

    describe('set', () => {
      it('값을 localStorage에 저장해야 한다', () => {
        const testData = { name: 'test', value: 456 };
        storage.set('testKey', testData);

        const stored = localStorage.getItem('testKey');
        expect(JSON.parse(stored)).toEqual(testData);
      });

      it('문자열을 저장해야 한다', () => {
        storage.set('stringKey', 'test string');

        const stored = localStorage.getItem('stringKey');
        expect(JSON.parse(stored)).toBe('test string');
      });

      it('숫자를 저장해야 한다', () => {
        storage.set('numberKey', 123);

        const stored = localStorage.getItem('numberKey');
        expect(JSON.parse(stored)).toBe(123);
      });

      it('배열을 저장해야 한다', () => {
        const testArray = [1, 2, 3];
        storage.set('arrayKey', testArray);

        const stored = localStorage.getItem('arrayKey');
        expect(JSON.parse(stored)).toEqual(testArray);
      });
    });

    describe('remove', () => {
      it('localStorage에서 값을 삭제해야 한다', () => {
        localStorage.setItem('testKey', 'test value');

        storage.remove('testKey');

        const result = localStorage.getItem('testKey');
        expect(result).toBeNull();
      });

      it('존재하지 않는 키를 삭제해도 에러가 발생하지 않아야 한다', () => {
        expect(() => storage.remove('nonExistent')).not.toThrow();
      });
    });
  });
});
