// Jest 테스트 환경 전역 설정 파일
import '@testing-library/jest-dom';

// jest-axe for accessibility testing
import { toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

// Fetch API polyfill for Node.js test environment (required for MSW)
import 'whatwg-fetch';

// TextEncoder/TextDecoder polyfill for Jest environment
if (typeof global.TextEncoder === 'undefined') {
  const { TextEncoder, TextDecoder } = require('util');
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder as any;
}

// Web Streams API polyfill for MSW
if (typeof global.TransformStream === 'undefined') {
  const { TransformStream, ReadableStream, WritableStream } = require('web-streams-polyfill/dist/ponyfill');
  global.TransformStream = TransformStream;
  global.ReadableStream = ReadableStream;
  global.WritableStream = WritableStream;
}

// BroadcastChannel polyfill for MSW
if (typeof global.BroadcastChannel === 'undefined') {
  global.BroadcastChannel = class BroadcastChannel {
    constructor(public name: string) {}
    postMessage() {}
    close() {}
    addEventListener() {}
    removeEventListener() {}
    dispatchEvent() { return true; }
    onmessage = null;
    onmessageerror = null;
  } as any;
}

// localStorage Mock
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as any;

// sessionStorage Mock
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.sessionStorage = sessionStorageMock as any;

// window.matchMedia Mock
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// IntersectionObserver Mock
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as any;

// ResizeObserver Mock
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
} as any;

// Kakao Maps API Mock
(global as any).kakao = {
  maps: {
    Map: jest.fn().mockImplementation(() => ({
      setCenter: jest.fn(),
      setLevel: jest.fn(),
      getCenter: jest.fn(),
      getLevel: jest.fn(),
    })),
    LatLng: jest.fn().mockImplementation((lat, lng) => ({ lat, lng })),
    Marker: jest.fn().mockImplementation(() => ({
      setMap: jest.fn(),
      setPosition: jest.fn(),
    })),
    event: {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    },
    services: {
      Places: jest.fn().mockImplementation(() => ({
        keywordSearch: jest.fn(),
      })),
      Geocoder: jest.fn().mockImplementation(() => ({
        addressSearch: jest.fn(),
        coord2Address: jest.fn(),
      })),
    },
  },
};

// window.scrollTo Mock
window.scrollTo = jest.fn();

// requestAnimationFrame Mock
global.requestAnimationFrame = (callback: FrameRequestCallback) => {
  setTimeout(callback, 0);
  return 0;
};

// cancelAnimationFrame Mock
global.cancelAnimationFrame = jest.fn();

// Image Mock (for image loading tests)
(global.Image as any) = class {
  onload = jest.fn();
  onerror = jest.fn();
  src = '';
  alt = '';
};

// URL.createObjectURL Mock
window.URL.createObjectURL = jest.fn(() => 'mocked-url');
window.URL.revokeObjectURL = jest.fn();

// Console 경고 억제 (테스트 출력 정리를 위해)
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  console.error = (...args: any[]) => {
    // React 18의 특정 경고 억제
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning: ReactDOM.render') ||
        args[0].includes('Warning: useLayoutEffect') ||
        args[0].includes('Not implemented: HTMLFormElement.prototype.submit'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };

  console.warn = (...args: any[]) => {
    // 특정 경고 억제
    if (
      typeof args[0] === 'string' &&
      args[0].includes('componentWillReceiveProps')
    ) {
      return;
    }
    originalWarn.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
});

// MSW (Mock Service Worker) Setup
// Import MSW server and handlers
import { setupServer } from 'msw/node';
import { handlers } from './__mocks__/handlers';

// Create MSW server with handlers
export const server = setupServer(...handlers);

// Start MSW server before all tests
beforeAll(() => {
  server.listen({
    onUnhandledRequest: 'warn', // Warn about unhandled requests
  });
});

// Reset handlers after each test
afterEach(() => {
  server.resetHandlers();
});

// Close MSW server after all tests
afterAll(() => {
  server.close();
});

// 각 테스트 후 모든 Mock 초기화
afterEach(() => {
  jest.clearAllMocks();
  localStorageMock.getItem.mockClear();
  localStorageMock.setItem.mockClear();
  localStorageMock.removeItem.mockClear();
  localStorageMock.clear.mockClear();
});
