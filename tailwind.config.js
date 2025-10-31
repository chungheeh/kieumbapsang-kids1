/**
 * Tailwind CSS Configuration
 *
 * Kids Mode 색상 시스템:
 * - kids.gradient: 밝은 그라데이션 배경 (green-50 → emerald-50 → teal-50)
 * - kids.accent: 다채로운 악센트 컬러 (primary, yellow, orange, pink, purple, blue)
 * - kids.badge: 배지 및 상태 표시 색상
 * - kids.dark: 다크 모드 전용 색상
 *
 * 사용 예시:
 * - bg-kids-gradient (라이트 모드 배경)
 * - dark:bg-kids-gradient-dark (다크 모드 배경)
 * - text-kids-accent-primary (메인 악센트 텍스트)
 * - bg-kids-badge-success (성공 배지 배경)
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 클래스 기반 다크 모드 활성화
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#66ec71",
          50: "hsl(134, 80%, 95%)",
          100: "hsl(134, 80%, 90%)",
          200: "hsl(134, 80%, 85%)",
          300: "hsl(134, 80%, 80%)",
          400: "hsl(134, 80%, 75%)",
          500: "hsl(134, 80%, 66%)",
          600: "hsl(134, 80%, 56%)",
          700: "hsl(134, 80%, 46%)",
          800: "hsl(134, 80%, 36%)",
          900: "hsl(134, 80%, 26%)",
        },
        chart: {
          DEFAULT: "hsl(134, 80%, 66%)",
          100: "hsl(134, 75%, 70%)",
          200: "hsl(134, 70%, 65%)",
          300: "hsl(134, 65%, 60%)",
          400: "hsl(134, 60%, 55%)",
          500: "hsl(134, 55%, 50%)",
        },
        destructive: {
          DEFAULT: "#ff4747",
          50: "#fff2f2",
          100: "#ffe6e6",
          200: "#ffcccc",
          300: "#ff9999",
          400: "#ff6666",
          500: "#ff4747",
          600: "#cc3939",
          700: "#992b2b",
          800: "#661d1d",
          900: "#330e0e",
        },
        neutral: {
          light: {
            DEFAULT: "#ffffff",
            50: "#ffffff",
            100: "#f8f9fa",
            200: "#e9ecef",
            300: "#dee2e6",
            400: "#ced4da",
            500: "#adb5bd",
            600: "#6c757d",
            700: "#495057",
            800: "#343a40",
            900: "#212529",
          },
          dark: {
            DEFAULT: "hsl(134, 15%, 15%)",
            50: "hsl(134, 15%, 95%)",
            100: "hsl(134, 15%, 85%)",
            200: "hsl(134, 15%, 75%)",
            300: "hsl(134, 15%, 65%)",
            400: "hsl(134, 15%, 55%)",
            500: "hsl(134, 15%, 45%)",
            600: "hsl(134, 15%, 35%)",
            700: "hsl(134, 15%, 25%)",
            800: "hsl(134, 15%, 15%)",
            900: "hsl(134, 15%, 5%)",
          },
        },
        /**
         * Kids Mode 색상 시스템
         *
         * 어린이 친화적인 밝고 부드러운 색상 팔레트
         * 라이트/다크 모드 모두 지원
         */
        kids: {
          /**
           * 그라데이션 배경 색상
           * 라이트 모드: 밝은 파스텔 톤 (green-50 → emerald-50 → teal-50)
           */
          gradient: {
            from: '#f0fdf4', // Tailwind green-50
            via: '#ecfdf5',  // Tailwind emerald-50
            to: '#f0fdfa',   // Tailwind teal-50
          },

          /**
           * 악센트 컬러
           * 다양한 UI 요소에 사용되는 밝고 활기찬 색상
           */
          accent: {
            primary: '#66ec71',  // 메인 브랜드 컬러
            yellow: '#fbbf24',   // Tailwind amber-400
            orange: '#fb923c',   // Tailwind orange-400
            pink: '#f472b6',     // Tailwind pink-400
            purple: '#a78bfa',   // Tailwind violet-400
            blue: '#60a5fa',     // Tailwind blue-400
          },

          /**
           * 배지 및 상태 표시 색상
           * 성공/경고/정보/위험 상태를 나타내는 색상
           */
          badge: {
            gradient: {
              start: '#86efac', // Tailwind green-300
              end: '#34d399',   // Tailwind emerald-400
            },
            success: '#22c55e', // Tailwind green-500
            warning: '#eab308', // Tailwind yellow-500
            info: '#3b82f6',    // Tailwind blue-500
            danger: '#ef4444',  // Tailwind red-500
          },

          /**
           * 다크 모드 전용 색상
           * 어두운 배경에서도 가독성과 대비를 유지
           */
          dark: {
            gradient: {
              from: '#064e3b', // Tailwind green-900
              via: '#065f46',  // Tailwind emerald-900
              to: '#134e4a',   // Tailwind teal-900
            },
            badge: {
              gradient: {
                start: '#166534', // Tailwind green-800
                end: '#047857',   // Tailwind emerald-700
              },
            },
          },
        },
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        'sm': '0.375rem',
        'md': '0.75rem',
        'lg': '1rem',
        'xl': '1.5rem',
        'full': '9999px',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      height: {
        screen: ['100vh /* fallback */', '100dvh'],
      },
      minHeight: {
        screen: ['100vh /* fallback */', '100dvh'],
      },
      maxHeight: {
        screen: ['100vh /* fallback */', '100dvh'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.05)',
        'pressed': 'inset 0 1px 2px rgba(0, 0, 0, 0.1)',
      },
      backgroundImage: {
        /**
         * Kids Mode 그라데이션 배경
         *
         * kids-gradient: 라이트 모드 전용 부드러운 파스텔 그라데이션
         * kids-gradient-dark: 다크 모드 전용 깊은 녹색 그라데이션
         */
        'kids-gradient': 'linear-gradient(to bottom, #f0fdf4, #ecfdf5, #f0fdfa)',
        'kids-gradient-dark': 'linear-gradient(to bottom, #064e3b, #065f46, #134e4a)',

        /**
         * Kids Mode 배지 그라데이션
         *
         * 135도 각도로 대각선 그라데이션
         * 배지, 버튼, 카드 등에 활용
         */
        'kids-badge-gradient': 'linear-gradient(135deg, #86efac, #34d399)',
        'kids-badge-gradient-dark': 'linear-gradient(135deg, #166534, #047857)',
      },
    },
  },
  plugins: [],
}

