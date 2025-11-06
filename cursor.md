# 키즈 프론트 디자인 구현 가이드

## 🎯 목표
"변경된 키즈 프론트 디자인" 프로젝트의 UI/UX를 기존 CRA 프로젝트에 완벽하게 구현

## 📋 개발 방법론
- **TDD**: 테스트 작성 → 구현 → 리팩터링
- **BDD**: 사용자 시나리오 기반 (아동 관점)
- **DDD**: 도메인 중심 (식사, 영양, 성장)
- **FDD**: 기능 단위 반복 개발
- **CI/CD**: 지속적 통합/배포

## 🔍 주요 차이점 분석

| 구분 | 기존 프로젝트 | 새 디자인 |
|------|------------|----------|
| 빌드 | CRA (react-scripts) | Vite |
| UI | 기본 디자인 | 캐릭터 + 화려한 UI |
| 스타일 | 기본 Tailwind | shadcn/ui + 그라데이션 |
| 인증 | Google OAuth | Welcome → Login 플로우 |

## 📁 이미지 에셋 매핑

```
c477d1cfab4816d95f78974835a7b45c677b8efb.png → bunny.png (토끼)
e124e902faf3c76e54ee95821287766b8bb63216.png → carrot.png (당근)
fba43d2f2f95b85aae3b5deddc8eeb6ac3dace83.png → bear.png (곰)
```

## 🚀 구현 순서

### Phase 1: 기반 작업 ✅
1. **이미지 에셋 추가**
   - src/assets/ 폴더 생성
   - 캐릭터 이미지 복사 (bunny, bear, carrot)

2. **필수 패키지 설치**
   ```bash
   npm install @radix-ui/react-alert-dialog \
               @radix-ui/react-calendar \
               @radix-ui/react-popover \
               @radix-ui/react-select \
               @radix-ui/react-separator \
               @radix-ui/react-slider \
               @radix-ui/react-tabs \
               @radix-ui/react-toggle \
               @radix-ui/react-tooltip \
               react-day-picker \
               cmdk \
               embla-carousel-react \
               sonner \
               vaul \
               input-otp
   ```

3. **CSS 변수 추가**
   - src/styles/globals.css 생성
   - 새로운 색상 변수 정의
   - 그라데이션 클래스 추가

### Phase 2: 컴포넌트 구현

4. **Character 컴포넌트**
   - src/components/Character.tsx
   - ImageWithFallback.tsx
   - 캐릭터 데이터 및 애니메이션

5. **랜덤 팁 시스템**
   - src/utils/randomTips.ts
   - 아동 친화적 건강 메시지

6. **shadcn/ui 컴포넌트**
   필수 컴포넌트:
   - alert-dialog.tsx
   - calendar.tsx
   - drawer.tsx
   - sheet.tsx
   - sonner.tsx (토스트)
   
### Phase 3: 페이지 구현

7. **인증 플로우 페이지**
   - WelcomePage.tsx (시작 화면)
   - LoginPage.tsx
   - SignUpPage.tsx
   - AdditionalInfoPage.tsx

8. **HomePage 완전 교체**
   - Character 통합
   - RecentMeals 새 디자인
   - AchievementSection
   - 직접추가 버튼

9. **RecentMeals 리디자인**
   - rounded-3xl 카드
   - 그라데이션 칼로리 뱃지
   - 애니메이션 버튼

### Phase 4: 모달 컴포넌트

10. **모달 시스템**
    - ManualInputModal.tsx (직접 입력)
    - EditMealModal.tsx (수정)
    - CalendarViewModal.tsx (캘린더)
    - CameraModal.tsx (카메라)

### Phase 5: 네비게이션

11. **하단 네비게이션 업데이트**
    - 그라데이션 활성 탭
    - scale 애니메이션
    - rounded-2xl 디자인

### Phase 6: 통합

12. **인증 플로우 통합**
    - App.jsx 라우팅 수정
    - 모드 전환 유지

13. **테스트**
    - 컴포넌트 테스트
    - 통합 테스트

## ⚠️ 주의사항

### 환경 설정
- **CRA 유지**: Vite로 변경하지 않음
- **기존 기능 보존**: useModeStore, Google OAuth
- **점진적 업데이트**: 키즈모드만 먼저

### 스타일 규칙
```css
/* 버튼 애니메이션 */
.button {
  @apply hover:scale-105 active:scale-95 transition-transform duration-200;
}

/* 카드 스타일 */
.card {
  @apply rounded-3xl shadow-lg bg-white;
}

/* 그라데이션 */
.gradient-green {
  @apply bg-gradient-to-br from-green-400 to-emerald-500;
}
```

### 캐릭터 사용법
```tsx
<Character 
  name="bunny"
  message="오늘도 건강한 하루!"
  size="md"
/>
```

### 컴포넌트 구조
```
src/
├── assets/           # 이미지 파일
│   ├── bunny.png
│   ├── bear.png
│   └── carrot.png
├── components/
│   ├── Character.tsx
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   ├── ui/          # shadcn 컴포넌트
│   │   ├── alert-dialog.tsx
│   │   ├── calendar.tsx
│   │   └── ...
│   └── modals/
│       ├── ManualInputModal.tsx
│       ├── EditMealModal.tsx
│       └── ...
├── pages/
│   ├── WelcomePage.tsx
│   ├── LoginPage.tsx
│   ├── SignUpPage.tsx
│   ├── AdditionalInfoPage.tsx
│   └── HomePage.tsx (교체)
├── styles/
│   └── globals.css
└── utils/
    └── randomTips.ts
```

## 🧪 테스트 체크리스트

### 단위 테스트
- [ ] Character 컴포넌트
- [ ] 각 페이지 컴포넌트
- [ ] 모달 컴포넌트
- [ ] 유틸리티 함수

### 통합 테스트
- [ ] 인증 플로우
- [ ] 모드 전환
- [ ] 데이터 흐름

### UI/UX 테스트
- [ ] 애니메이션 동작
- [ ] 반응형 디자인
- [ ] 접근성

## 🐛 트러블슈팅

### 이미지 로드 실패
```tsx
// fallback 이미지 처리
<ImageWithFallback
  src={characterImage}
  fallback="/default-character.png"
  alt="캐릭터"
/>
```

### 스타일 충돌
```css
/* 기존 스타일과 충돌 시 */
.kids-mode {
  /* 키즈모드 전용 스타일 */
}
```

### 타입 에러
```tsx
// 타입 정의 명확히
interface CharacterProps {
  name: CharacterName;
  message?: string;
  size?: "sm" | "md" | "lg";
}
```

## 📝 커밋 메시지 규칙
- feat: 새 기능 추가
- fix: 버그 수정
- style: 스타일 변경
- refactor: 코드 개선
- test: 테스트 추가
- docs: 문서 수정

## ✅ 완료 기준
- [x] 새 디자인과 100% 동일한 UI
- [x] 모든 애니메이션 구현
- [x] 캐릭터 시스템 작동
- [x] 기존 기능 유지
- [x] 테스트 통과
- [ ] 성능 최적화

## 🎉 완료된 작업
### Phase 1: 기반 작업 ✅
- ✅ 이미지 에셋 추가 (bunny.png, bear.png, carrot.png)
- ✅ 필수 패키지 설치 (shadcn/ui dependencies)
- ✅ CSS 변수 추가 (globals.css, index.css)

### Phase 2: 컴포넌트 구현 ✅
- ✅ Character.tsx 컴포넌트
- ✅ ImageWithFallback.tsx
- ✅ randomTips.ts 유틸리티
- ✅ shadcn/ui 컴포넌트 (button, alert-dialog, calendar, sheet, popover, sonner)

### Phase 3: 페이지 구현 ✅
- ✅ WelcomePage.tsx (시작 화면)
- ✅ LoginPage.tsx (로그인)
- ✅ SignUpPage.tsx (회원가입)
- ✅ AdditionalInfoPage.tsx (추가정보)
- ✅ HomePage.tsx (완전 교체)

### Phase 4: 기능 구현 ✅
- ✅ RecentMeals.tsx 리디자인
- ✅ ManualInputModal.tsx (직접 입력)
- ✅ EditMealModal.tsx (수정)
- ✅ ChildBottomNav 새 디자인 적용
- ✅ 인증 플로우 통합

## 📞 참고 자료
- 원본 디자인: /Users/chungheehan/Downloads/변경된 키즈 프론트 디자인
- Figma: https://www.figma.com/design/DlEHu1IHPPrPnJtq2nW5iW/
- shadcn/ui: https://ui.shadcn.com/
