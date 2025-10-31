# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Nurture (키움밥상) is a child welfare nutrition tracking platform built with React and TypeScript. The application helps monitor children's health through:
- Automatic nutrition analysis from payment card data
- Age-based nutritional imbalance detection
- BMI and growth percentile tracking
- Personalized nutrition improvement guides and alerts

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm start
# or
npm run dev

# Run tests in watch mode
npm test

# Build for production
npm run build
```

## Code Architecture

### Directory Structure

The codebase follows a **feature-based architecture**:

- **`src/features/`** - Feature modules organized by domain:
  - `auth/` - Authentication (Google OAuth, login forms)
  - `dashboard/` - Main dashboard components
  - `meals/` - Meal tracking, food data, nutrition charts
  - `mypage/` - User profile and account management
  - Each feature contains its own `components/`, `hooks/`, and `data/` subdirectories

- **`src/pages/`** - Full page components mapped to routes:
  - `Start.tsx`, `Login.tsx`, `AdditionalInfo.tsx` - Onboarding flow
  - `Dashboard.tsx`, `NutritionAnalysis.tsx`, `Meals.tsx`, `Calendar.tsx`, `MyPage.tsx`, `Settings.tsx` - Main app pages
  - `Store.tsx` - Store locator

- **`src/components/`** - Shared UI components:
  - `ui/` - Reusable components (Button, Card, Input, ConfirmModal)
  - `KakaoMap.tsx` - Kakao Maps integration component

- **`src/contexts/`** - React Context providers:
  - `UserContext.tsx` - Global user information state (height, weight, age, birthDate, address, guardian info)

- **`src/hooks/`** - Custom React hooks:
  - `useGoogleAuth.ts` - Google OAuth authentication hook

- **`src/lib/`** - Utility functions:
  - `utils.js` - Date formatting, number formatting, localStorage helpers, className utility

### Key Architectural Patterns

1. **Global State Management**:
   - `UserContext` wraps the entire app for user information
   - React Query (`@tanstack/react-query`) for server state management
   - Zustand for client state (configured in package.json)

2. **Routing & Layout**:
   - React Router v7 with centralized routing in `App.jsx`
   - Shared `Layout` component in `App.jsx` provides header and bottom navigation bar
   - Bottom nav has 5 items: Home, Nutrition Analysis, Add Meal (center FAB), Meals, My Page

3. **Authentication Flow**:
   - Google OAuth integration via `@react-oauth/google`
   - OAuth client ID configured in `App.jsx:167` (hardcoded)
   - Flow: Start → Login → Additional Info → Home/Dashboard

4. **Feature Module Pattern**:
   ```
   features/
   └── meals/
       ├── components/    # Feature-specific components
       ├── hooks/         # Feature-specific hooks
       └── data/          # Static data and constants
   ```

## Technology Stack

- **UI Framework**: React 19.1
- **Language**: TypeScript 4.9
- **Styling**: Tailwind CSS 3.3 with custom design system
- **Routing**: React Router DOM 7.8
- **State Management**: Zustand 5.0, React Query 5.87
- **Forms**: React Hook Form 7.62 + Zod 4.1 validation
- **Auth**: Google OAuth (`@react-oauth/google`)
- **Charts**: Chart.js 4.5, Recharts 3.2
- **Animation**: Framer Motion 12.23
- **Maps**: Kakao Maps SDK (configured in `index.jsx`)
- **Icons**: Lucide React, React Icons
- **Build Tool**: Create React App (react-scripts 5.0)

## Design System

### Tailwind Configuration (`tailwind.config.js`)

- **Primary Color**: Emerald green (`#66ec71`, HSL 134, 80%, 66%)
- **Custom Color Scales**: primary, chart, destructive, neutral (light/dark)
- **Safe Area Support**: Mobile-first with iOS safe area insets (`safe-top`, `safe-bottom`, etc.)
- **Dynamic Viewport Heights**: Uses `100dvh` for better mobile support
- **Custom Shadows**: `soft`, `pressed` for UI depth

### Component Standards

- All new UI components should go in `src/components/ui/`
- Feature-specific components stay within `src/features/{feature}/components/`
- Use the `cn()` utility from `src/lib/utils.js` for conditional className merging
- Components use TypeScript with proper interface definitions

## Important Implementation Details

1. **UserContext Usage**:
   - Access via `useUser()` hook from `src/contexts/UserContext.tsx`
   - Contains: name, email, height, weight, age, birthDate, address, guardian info
   - Two update methods: `updateUserInfo()` for partial updates, `setUserInfo()` for full replacement

2. **Google OAuth**:
   - Client ID is hardcoded in App.jsx (search for `GoogleOAuthProvider`)
   - If changing OAuth configuration, update the clientId prop in `App.jsx:167`

3. **Kakao Maps Integration**:
   - Global `window.kakao` object initialized in `index.jsx:7`
   - Used in store locator and location-based features
   - Requires Kakao Maps SDK loaded in `public/index.html`

4. **LocalStorage Utilities**:
   - Use `storage.get()`, `storage.set()`, `storage.remove()` from `src/lib/utils.js`
   - All localStorage operations include error handling

5. **Date Handling**:
   - Uses `date-fns` library with Korean locale
   - `formatDate()` utility available in `src/lib/utils.js`

6. **Testing**:
   - Jest + React Testing Library configured
   - Test files should use `.test.tsx` or `.test.ts` extension
   - Run tests with `npm test`

## Environment Variables

Example configuration in `src/features/dashboard/components/.env.example`:
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_API_VERSION=v1
REACT_APP_AUTH_DOMAIN=your-auth-domain
REACT_APP_AUTH_CLIENT_ID=your-client-id
REACT_APP_ENV=development
REACT_APP_DEBUG=true
```

Note: Create React App requires all custom env vars to be prefixed with `REACT_APP_`.

## Routing Structure

```
/                    → StartPage (landing)
/login               → LoginPage (Google OAuth)
/additional-info     → AdditionalInfoPage (user info collection)
/home                → DashboardPage (main dashboard)
/stats               → NutritionAnalysisPage (nutrition analytics)
/meals               → MealsPage (meal history)
/calendar            → CalendarPage (calendar view)
/stores              → StorePage (store locator with Kakao Maps)
/mypage              → MyPage (user profile)
/settings            → SettingsPage (app settings)
```
## Communication and Git Workflow

### Language Requirements

- **모든 응답은 한국어로 작성해야 합니다**
- All responses to the user must be in Korean
- Code comments should be in Korean when added or modified
- Commit messages must be in Korean

### Git Commit Guidelines

- **코드를 수정할 때마다 커밋을 생성하세요**
- Create a commit after each meaningful code change
- Use descriptive commit messages in Korean that explain what was changed and why
- Follow this commit message format:

```other
[타입] 간단한 제목


  

- 변경 사항 상세 설명


- 추가 변경 사항


  

🤖 Generated with Claude Code


Co-Authored-By: Claude <noreply@anthropic.com>
```

- Commit types: `[추가]` (add), `[수정]` (modify), `[삭제]` (delete), `[버그수정]` (bugfix), `[리팩토링]` (refactor)

### Issue Tracking

- **의미 있는 변경 사항이나 버그 수정 시 이슈를 생성하세요**
- Create GitHub issues for significant changes or bug fixes
- Link commits to issues using keywords: `Closes #이슈번호`, `Fixes #이슈번호`, `Resolves #이슈번호`
- Issue titles and descriptions should be in Korean

## Task Master AI Instructions

**Import Task Master's development workflow commands and guidelines, treat as if import is in the main CLAUDE.md file.**


Pages from `/home` onward use the shared Layout component with header and bottom navigation.

## Task Master AI Instructions
**Import Task Master's development workflow commands and guidelines, treat as if import is in the main CLAUDE.md file.**
@./.taskmaster/CLAUDE.md
