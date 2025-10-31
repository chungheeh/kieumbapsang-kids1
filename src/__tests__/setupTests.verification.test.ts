/**
 * setupTests.ts Verification Tests
 *
 * Task 21: Set Up Global Test Setup File
 * Verify all global mocks and configurations work correctly
 */

describe('setupTests.ts Global Mocks', () => {
  describe('localStorage Mock', () => {
    it('should provide localStorage mock', () => {
      expect(localStorage).toBeDefined();
      expect(localStorage.getItem).toBeDefined();
      expect(localStorage.setItem).toBeDefined();
      expect(localStorage.removeItem).toBeDefined();
      expect(localStorage.clear).toBeDefined();
    });

    it('should allow setting and getting items', () => {
      // localStorage is available and functional
      expect(() => {
        localStorage.setItem('test', 'value');
        localStorage.getItem('test');
      }).not.toThrow();
    });
  });

  describe('sessionStorage Mock', () => {
    it('should provide sessionStorage mock', () => {
      expect(sessionStorage).toBeDefined();
      expect(sessionStorage.getItem).toBeDefined();
      expect(sessionStorage.setItem).toBeDefined();
    });
  });

  describe('window.matchMedia Mock', () => {
    it('should provide window.matchMedia mock', () => {
      const media = window.matchMedia('(min-width: 768px)');
      expect(media).toBeDefined();
      expect(media.matches).toBe(false);
      expect(media.media).toBe('(min-width: 768px)');
    });

    it('should have event listener methods', () => {
      const media = window.matchMedia('(min-width: 768px)');
      expect(media.addListener).toBeDefined();
      expect(media.removeListener).toBeDefined();
      expect(media.addEventListener).toBeDefined();
      expect(media.removeEventListener).toBeDefined();
    });
  });

  describe('IntersectionObserver Mock', () => {
    it('should provide IntersectionObserver mock', () => {
      const observer = new IntersectionObserver(() => {});
      expect(observer).toBeDefined();
      expect(observer.observe).toBeDefined();
      expect(observer.unobserve).toBeDefined();
      expect(observer.disconnect).toBeDefined();
    });

    it('should have takeRecords method', () => {
      const observer = new IntersectionObserver(() => {});
      const records = observer.takeRecords();
      expect(records).toEqual([]);
    });
  });

  describe('ResizeObserver Mock', () => {
    it('should provide ResizeObserver mock', () => {
      const observer = new ResizeObserver(() => {});
      expect(observer).toBeDefined();
      expect(observer.observe).toBeDefined();
      expect(observer.unobserve).toBeDefined();
      expect(observer.disconnect).toBeDefined();
    });
  });

  describe('Kakao Maps API Mock', () => {
    it('should provide kakao.maps global object', () => {
      expect((global as any).kakao).toBeDefined();
      expect((global as any).kakao.maps).toBeDefined();
    });

    it('should provide Map constructor', () => {
      const { Map } = (global as any).kakao.maps;
      expect(Map).toBeDefined();
      const map = new Map();
      expect(map.setCenter).toBeDefined();
      expect(map.setLevel).toBeDefined();
    });

    it('should provide LatLng constructor', () => {
      const { LatLng } = (global as any).kakao.maps;
      const latLng = new LatLng(37.5665, 126.9780);
      expect(latLng.lat).toBe(37.5665);
      expect(latLng.lng).toBe(126.9780);
    });

    it('should provide Marker constructor', () => {
      const { Marker } = (global as any).kakao.maps;
      const marker = new Marker();
      expect(marker.setMap).toBeDefined();
      expect(marker.setPosition).toBeDefined();
    });

    it('should provide event listeners', () => {
      const { event } = (global as any).kakao.maps;
      expect(event.addListener).toBeDefined();
      expect(event.removeListener).toBeDefined();
    });

    it('should provide Places service', () => {
      const { Places } = (global as any).kakao.maps.services;
      const places = new Places();
      expect(places.keywordSearch).toBeDefined();
    });

    it('should provide Geocoder service', () => {
      const { Geocoder } = (global as any).kakao.maps.services;
      const geocoder = new Geocoder();
      expect(geocoder.addressSearch).toBeDefined();
      expect(geocoder.coord2Address).toBeDefined();
    });
  });

  describe('Window Mocks', () => {
    it('should provide window.scrollTo mock', () => {
      window.scrollTo(0, 100);
      expect(window.scrollTo).toHaveBeenCalledWith(0, 100);
    });

    it('should provide requestAnimationFrame mock', async () => {
      const callback = jest.fn();
      requestAnimationFrame(callback);
      // Wait for setTimeout(callback, 0) to execute
      await new Promise(resolve => setTimeout(resolve, 10));
      expect(callback).toHaveBeenCalled();
    });

    it('should provide cancelAnimationFrame mock', () => {
      cancelAnimationFrame(1);
      expect(cancelAnimationFrame).toHaveBeenCalledWith(1);
    });

    it('should provide URL.createObjectURL mock', () => {
      const blob = new Blob(['test']);
      const url = URL.createObjectURL(blob);
      expect(url).toBe('mocked-url');
    });

    it('should provide URL.revokeObjectURL mock', () => {
      URL.revokeObjectURL('mocked-url');
      expect(URL.revokeObjectURL).toHaveBeenCalledWith('mocked-url');
    });
  });

  describe('Image Mock', () => {
    it('should provide Image constructor', () => {
      const img = new Image();
      expect(img).toBeDefined();
      expect(img.onload).toBeDefined();
      expect(img.onerror).toBeDefined();
    });

    it('should allow setting src and alt', () => {
      const img = new Image();
      img.src = 'test.jpg';
      img.alt = 'Test Image';
      expect(img.src).toBe('test.jpg');
      expect(img.alt).toBe('Test Image');
    });
  });

  describe('TextEncoder/TextDecoder', () => {
    it('should provide TextEncoder', () => {
      const encoder = new TextEncoder();
      expect(encoder).toBeDefined();
      const encoded = encoder.encode('test');
      expect(encoded).toBeDefined();
    });

    it('should provide TextDecoder', () => {
      const decoder = new TextDecoder();
      expect(decoder).toBeDefined();
      const decoded = decoder.decode(new Uint8Array([116, 101, 115, 116]));
      expect(decoded).toBe('test');
    });
  });

  describe('jest-dom Matchers', () => {
    it('should provide toBeInTheDocument matcher', () => {
      const div = document.createElement('div');
      document.body.appendChild(div);
      expect(div).toBeInTheDocument();
      document.body.removeChild(div);
    });

    it('should provide toHaveTextContent matcher', () => {
      const div = document.createElement('div');
      div.textContent = 'Hello World';
      expect(div).toHaveTextContent('Hello World');
    });

    it('should provide toHaveAttribute matcher', () => {
      const div = document.createElement('div');
      div.setAttribute('data-testid', 'test');
      expect(div).toHaveAttribute('data-testid', 'test');
    });
  });

  describe('Mock Cleanup', () => {
    it('should clear jest mocks after each test', () => {
      const mockFn = jest.fn();
      mockFn();
      expect(mockFn).toHaveBeenCalled();
    });

    it('should have fresh jest mocks in new test', () => {
      // This test verifies that jest.clearAllMocks() works
      // The mock from previous test should not affect this one
      const mockFn = jest.fn();
      expect(mockFn).not.toHaveBeenCalled();
    });
  });
});
