# E2E 테스트 인프라 및 CI/CD 요구사항

## 문서 개요

**작성일**: 2025-11-02
**프로젝트**: Nurture (키움밥상)
**목적**: E2E 테스트 실행을 위한 인프라 및 CI/CD 환경 요구사항 정의

---

## 1. 하드웨어 요구사항

### 1.1 로컬 개발 환경

| 구성 요소 | 최소 사양 | 권장 사양 | 비고 |
|----------|----------|----------|------|
| CPU | 4 Core | 8 Core | 병렬 테스트 실행 시 유리 |
| RAM | 8 GB | 16 GB | 브라우저 인스턴스 다수 실행 |
| 저장 공간 | 20 GB | 50 GB | 브라우저, 비디오, 스크린샷 |
| 디스플레이 | 1920x1080 | 2560x1440 | Cypress UI 모드 사용 시 |
| 네트워크 | 10 Mbps | 100 Mbps | npm 패키지 다운로드 |

### 1.2 CI/CD 러너 (GitHub Actions)

#### Cypress 실행 환경

| 구성 요소 | 사양 | 비고 |
|----------|------|------|
| OS | Ubuntu 22.04 LTS | GitHub Actions 기본 제공 |
| CPU | 2-core | ubuntu-latest |
| RAM | 7 GB | GitHub Actions 표준 |
| 저장 공간 | 14 GB SSD | 아티팩트 임시 저장 |
| 실행 시간 제한 | 6시간 | 무료 플랜 제한 |

**병렬 실행 매트릭스**:
- 브라우저: Chrome, Firefox (2개 병렬)
- 예상 실행 시간: 10-15분 (각 브라우저)
- 총 CI 시간: 15-20분

#### Playwright 실행 환경

| 구성 요소 | 사양 | 비고 |
|----------|------|------|
| OS | Ubuntu 22.04 LTS | 크로스 브라우저 지원 |
| CPU | 2-core | 샤딩 병렬 처리 |
| RAM | 7 GB | 브라우저 3개 실행 가능 |
| 저장 공간 | 14 GB SSD | Chromium, Firefox, WebKit |
| 샤드 개수 | 4개 | 병렬 실행 최적화 |

**병렬 실행 샤딩**:
- 샤드: 1/4, 2/4, 3/4, 4/4 (4개 병렬)
- 예상 실행 시간: 5-8분 (각 샤드)
- 총 CI 시간: 8-10분

---

## 2. 소프트웨어 요구사항

### 2.1 필수 소프트웨어

| 소프트웨어 | 버전 | 설치 방법 | 용도 |
|-----------|------|----------|------|
| Node.js | 18.x LTS | [nodejs.org](https://nodejs.org/) | JavaScript 런타임 |
| npm | 9.x+ | Node.js에 포함 | 패키지 관리자 |
| Git | 2.30+ | [git-scm.com](https://git-scm.com/) | 버전 관리 |
| Chrome | 최신 stable | [google.com/chrome](https://www.google.com/chrome/) | E2E 테스트 브라우저 |

### 2.2 선택 소프트웨어

| 소프트웨어 | 버전 | 용도 |
|-----------|------|------|
| Firefox | 최신 stable | 크로스 브라우저 테스트 |
| Docker | 24.x+ | 컨테이너화 (선택 사항) |
| Docker Compose | 2.x+ | 로컬 E2E 환경 구성 |

### 2.3 브라우저 버전 매트릭스

#### Cypress 지원 브라우저

| 브라우저 | 지원 버전 | 우선순위 | 비고 |
|---------|----------|----------|------|
| Chrome | 64+ | **P0** | 주 타겟 브라우저 |
| Edge | 79+ | P1 | Chromium 기반 |
| Firefox | 86+ | P1 | 크로스 브라우저 검증 |
| Electron | 내장 | P2 | Headless 테스트 |

#### Playwright 지원 브라우저

| 브라우저 | 지원 버전 | 우선순위 | 비고 |
|---------|----------|----------|------|
| Chromium | 최신 | **P0** | Chrome, Edge 호환 |
| Firefox | 최신 | P1 | Mozilla 엔진 |
| WebKit | 최신 | P1 | Safari 호환 (macOS/iOS) |

---

## 3. 네트워크 요구사항

### 3.1 포트 할당

| 포트 | 서비스 | 용도 | 접근 제어 |
|------|--------|------|----------|
| 3000 | React Dev Server | 앱 실행 | localhost |
| 8000 | Mock API (선택) | MSW 대체 | localhost |
| 5173 | Vite Dev Server (미래) | CRA 대체 시 | localhost |

### 3.2 외부 의존성

| 서비스 | URL | 용도 | Mock 필요 여부 |
|--------|-----|------|---------------|
| Google OAuth | accounts.google.com | 로그인 인증 | ✅ 필수 |
| Kakao Maps API | dapi.kakao.com | 지도 렌더링 | ✅ 필수 |
| 영양 DB API | (미정) | 영양 분석 | ✅ 권장 |
| GitHub Actions | api.github.com | CI/CD | ❌ 불필요 |

### 3.3 방화벽 규칙

**로컬 개발 환경**:
- Inbound: 3000/tcp (localhost only)
- Outbound: 443/tcp (npm registry, GitHub, Cypress Cloud)

**CI/CD 환경 (GitHub Actions)**:
- Outbound: 443/tcp (npm, Docker Hub, 아티팩트 업로드)
- Inbound: 없음 (완전 격리)

---

## 4. 스토리지 요구사항

### 4.1 로컬 개발 환경

| 항목 | 예상 크기 | 위치 | 정리 주기 |
|------|----------|------|----------|
| node_modules | 500 MB | 프로젝트 루트 | 수동 |
| Cypress 캐시 | 200 MB | ~/.cache/Cypress | 수동 |
| Playwright 브라우저 | 1.2 GB | ~/.cache/ms-playwright | 수동 |
| 테스트 비디오 (Cypress) | 10 MB/테스트 | cypress/videos/ | 매주 |
| 스크린샷 (실패 시) | 500 KB/테스트 | cypress/screenshots/ | 매주 |
| Trace 파일 (Playwright) | 5 MB/테스트 | test-results/ | 매주 |

**권장 정리 스크립트**:
```bash
# package.json
{
  "scripts": {
    "clean:e2e": "rm -rf cypress/videos cypress/screenshots test-results playwright-report",
    "clean:cache": "rm -rf ~/.cache/Cypress ~/.cache/ms-playwright"
  }
}
```

### 4.2 CI/CD 환경

#### GitHub Actions 아티팩트

| 항목 | 크기 제한 | 보관 기간 | 비고 |
|------|----------|----------|------|
| 스크린샷 (실패) | 500 MB/실행 | 30일 | 무료 플랜 제한 |
| 비디오 (실패) | 1 GB/실행 | 30일 | 실패 시만 저장 |
| Trace 파일 | 500 MB/실행 | 30일 | 디버깅용 |
| 테스트 리포트 | 10 MB/실행 | 90일 | HTML, JUnit XML |

**GitHub Actions 스토리지 할당량**:
- 무료 플랜: 500 MB 총합
- Pro 플랜: 2 GB 총합
- Team 플랜: 50 GB 총합

**권장 아티팩트 정책**:
```yaml
# .github/workflows/e2e-cypress.yml
- name: Upload screenshots
  if: failure()
  uses: actions/upload-artifact@v3
  with:
    name: cypress-screenshots-${{ matrix.browser }}
    path: cypress/screenshots
    retention-days: 7  # 7일로 단축하여 스토리지 절약
```

---

## 5. CI/CD 파이프라인 구조

### 5.1 파이프라인 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                     GitHub Repository                        │
└───────────────────────────────┬─────────────────────────────┘
                                │
                    ┌───────────▼────────────┐
                    │  Push / Pull Request   │
                    └───────────┬────────────┘
                                │
            ┌───────────────────┼───────────────────┐
            │                   │                   │
    ┌───────▼────────┐  ┌──────▼───────┐  ┌───────▼────────┐
    │   Lint & Unit  │  │  Build Check │  │   E2E Tests    │
    │     Tests      │  │              │  │   (Cypress)    │
    └───────┬────────┘  └──────┬───────┘  └───────┬────────┘
            │                   │                   │
            └───────────────────┼───────────────────┘
                                │
                    ┌───────────▼────────────┐
                    │    All Checks Pass     │
                    └───────────┬────────────┘
                                │
                    ┌───────────▼────────────┐
                    │  Ready for Deployment  │
                    └────────────────────────┘
```

### 5.2 파이프라인 단계별 상세

#### Stage 1: 코드 품질 검증 (2-3분)

| 단계 | 도구 | 실행 조건 | 비고 |
|------|------|----------|------|
| Linting | ESLint | 모든 Push/PR | TypeScript, React 규칙 |
| Formatting | Prettier | 모든 Push/PR | 코드 스타일 일관성 |
| Type Check | tsc | 모든 Push/PR | TypeScript 컴파일 검증 |

#### Stage 2: 단위 및 통합 테스트 (3-5분)

| 단계 | 도구 | 실행 조건 | 비고 |
|------|------|----------|------|
| Unit Tests | Jest | 모든 Push/PR | 70% 커버리지 목표 |
| Component Tests | React Testing Library | 모든 Push/PR | UI 컴포넌트 |
| A11y Tests | jest-axe | 모든 Push/PR | WCAG 2.1 AA |

#### Stage 3: 빌드 검증 (2-3분)

| 단계 | 도구 | 실행 조건 | 비고 |
|------|------|----------|------|
| Build | react-scripts build | 모든 Push/PR | 프로덕션 빌드 |
| Bundle Analysis | webpack-bundle-analyzer | 선택적 | 번들 크기 검증 |

#### Stage 4: E2E 테스트 (10-15분)

| 단계 | 도구 | 실행 조건 | 비고 |
|------|------|----------|------|
| E2E (Chrome) | Cypress | PR to main | P0 테스트 |
| E2E (Firefox) | Cypress | PR to main | P1 테스트 |
| E2E (WebKit) | Playwright | Nightly | P2 테스트 (선택) |

**총 예상 시간**: 17-26분 (병렬 실행 시)

### 5.3 트리거 조건

| 이벤트 | 실행 범위 | 비고 |
|--------|----------|------|
| `push` to `main` | 전체 파이프라인 | 배포 전 최종 검증 |
| `push` to `develop` | 전체 파이프라인 | 개발 브랜치 검증 |
| `pull_request` to `main` | 전체 파이프라인 | PR 승인 전 검증 |
| `pull_request` to `develop` | Lint + Unit + E2E (Chrome) | 빠른 피드백 |
| `schedule` (Nightly) | 전체 + 크로스 브라우저 | 포괄적 검증 |
| `workflow_dispatch` | 수동 선택 | 디버깅 및 테스트 |

---

## 6. 병렬 실행 전략

### 6.1 Cypress 병렬 실행

#### 무료 플랜 (GitHub Actions)

**병렬화 방법**: 브라우저 매트릭스

```yaml
strategy:
  matrix:
    browser: [chrome, firefox]
  fail-fast: false
```

**예상 성능**:
- Chrome: 12분
- Firefox: 12분
- **총 시간**: 12분 (병렬 실행)
- **비용**: $0 (GitHub Actions 무료 플랜 내)

#### Cypress Cloud (유료 플랜)

**병렬화 방법**: 테스트 파일 기반 샤딩

```yaml
- name: Run Cypress tests
  run: cypress run --parallel --record --key ${{ secrets.CYPRESS_RECORD_KEY }}
```

**예상 성능**:
- 워커 수: 4개
- **총 시간**: 5-7분
- **비용**: 월 $75 (Business 플랜)

### 6.2 Playwright 병렬 실행

#### Sharding (무료)

```yaml
strategy:
  matrix:
    shard: [1, 2, 3, 4]
```

**예상 성능**:
- 샤드당 시간: 6분
- **총 시간**: 6분 (병렬 실행)
- **비용**: $0 (GitHub Actions 무료 플랜 내)

### 6.3 병렬 실행 권장사항

| 시나리오 | 권장 전략 | 예상 시간 | 비용 |
|---------|----------|----------|------|
| PR 검증 (빠른 피드백) | Cypress Chrome only | 12분 | 무료 |
| Main 브랜치 병합 | Cypress Chrome + Firefox | 12분 | 무료 |
| Nightly 빌드 | Playwright 4-shard | 6분 | 무료 |
| 크로스 브라우저 전체 | Playwright 5 projects | 8분 | 무료 |

---

## 7. 비용 추정

### 7.1 로컬 개발 환경

| 항목 | 초기 비용 | 월간 비용 | 연간 비용 |
|------|----------|----------|----------|
| 개발자 PC (권장 사양) | $1,500 | $0 | $0 |
| 인터넷 연결 (100 Mbps) | $0 | $50 | $600 |
| 전력 소비 (테스트 실행) | $0 | $10 | $120 |
| **소계** | **$1,500** | **$60** | **$720** |

### 7.2 CI/CD 환경 (GitHub Actions)

#### 무료 플랜

| 항목 | 월간 할당량 | 사용 예상 | 초과 비용 |
|------|-----------|----------|----------|
| Public Repo 분 | 무제한 | - | $0 |
| Private Repo 분 | 2,000분 | 500분 | $0 |
| 스토리지 | 500 MB | 200 MB | $0 |
| 아티팩트 다운로드 | 500 MB | 100 MB | $0 |
| **월간 비용** | - | - | **$0** |

**사용량 계산** (월 100회 PR 기준):
- PR당 E2E 시간: 12분
- 총 사용 시간: 100 × 12 = 1,200분
- 무료 할당량 초과: 없음 (Public Repo)

#### 유료 플랜 (필요 시)

| 플랜 | 월간 분 | 스토리지 | 가격 | 적합한 경우 |
|------|---------|---------|------|------------|
| Free | 2,000 | 500 MB | $0 | Public Repo |
| Team | 3,000 | 2 GB | $4/user | Private Repo, 팀 협업 |

### 7.3 E2E 테스트 클라우드 서비스 (선택 사항)

#### Cypress Cloud

| 플랜 | 월간 테스트 | 병렬 처리 | 가격 | ROI |
|------|-----------|----------|------|-----|
| Free | 500회 | 3 workers | $0 | 소규모 프로젝트 |
| Business | 무제한 | 5 workers | $75 | 테스트 시간 절감 (12분 → 5분) |

**ROI 분석**:
- 무료 플랜: 월 500회 제한, 개발 초기 단계 적합
- Business 플랜: 시간 절감 7분 × 100회 = 700분 절약 → **$75 가치 있음** (대규모 팀)

#### Playwright Cloud (BrowserStack, Sauce Labs)

| 서비스 | 월간 가격 | 병렬 처리 | 크로스 브라우저 | 비고 |
|--------|----------|----------|----------------|------|
| BrowserStack | $39+ | 2+ workers | ✅ 20+ | 모바일 브라우저 포함 |
| Sauce Labs | $49+ | 2+ workers | ✅ 30+ | 레거시 브라우저 지원 |

**권장**: 현재 프로젝트 규모에서는 **불필요** (GitHub Actions 무료 플랜 충분)

### 7.4 총 비용 요약 (연간)

| 시나리오 | 초기 비용 | 연간 운영 비용 | 총 비용 (첫해) |
|---------|----------|--------------|--------------|
| **최소 구성** (GitHub Actions 무료) | $0 | $0 | **$0** |
| **권장 구성** (Cypress Cloud Free) | $0 | $0 | **$0** |
| **프리미엄 구성** (Cypress Business) | $0 | $900 | **$900** |

**결론**: 프로젝트 초기 단계에서는 **완전 무료** 운영 가능 (GitHub Actions 무료 플랜 활용)

---

## 8. 확장성 계획

### 8.1 단계별 확장 전략

#### Phase 1: 초기 구축 (0-3개월)

**목표**: E2E 테스트 인프라 구축 및 핵심 플로우 커버리지

| 항목 | 구성 | 비용 |
|------|------|------|
| CI/CD | GitHub Actions (무료) | $0 |
| E2E 도구 | Cypress | $0 |
| 브라우저 | Chrome only | $0 |
| 병렬화 | 없음 | $0 |

**예상 성능**: 12-15분/실행

#### Phase 2: 최적화 (3-6개월)

**목표**: 병렬 실행 및 크로스 브라우저 테스트 추가

| 항목 | 구성 | 비용 |
|------|------|------|
| CI/CD | GitHub Actions (무료) | $0 |
| E2E 도구 | Cypress + Playwright | $0 |
| 브라우저 | Chrome, Firefox, WebKit | $0 |
| 병렬화 | 매트릭스 (2개) | $0 |

**예상 성능**: 10-12분/실행 (병렬)

#### Phase 3: 대규모 확장 (6-12개월)

**목표**: 테스트 속도 극대화 및 모바일 테스트 추가

| 항목 | 구성 | 비용 |
|------|------|------|
| CI/CD | GitHub Actions + Cypress Cloud | $75/월 |
| E2E 도구 | Cypress + Playwright | $0 |
| 브라우저 | 5+ browsers + Mobile | $0 |
| 병렬화 | 5 workers (Cypress Cloud) | 포함 |

**예상 성능**: 5-7분/실행 (병렬)

### 8.2 트래픽 증가 시나리오

| 월간 PR 수 | 총 실행 시간 | GitHub Actions 비용 | Cypress Cloud 비용 | 총 비용 |
|-----------|-------------|--------------------|--------------------|---------|
| 50회 | 600분 | $0 (무료) | $0 (Free) | **$0** |
| 100회 | 1,200분 | $0 (무료) | $0 (Free) | **$0** |
| 200회 | 2,400분 | $0 (Public) | $75 (Business) | **$75** |
| 500회 | 6,000분 | $0 (Public) | $75 (Business) | **$75** |

**권장 임계값**:
- **< 100 PR/월**: 무료 플랜만 사용
- **100-200 PR/월**: Cypress Cloud 검토 시작
- **> 200 PR/월**: Cypress Cloud Business 도입 권장

### 8.3 팀 규모별 권장 구성

| 팀 규모 | 개발자 수 | 월간 PR | 권장 구성 | 예상 비용 |
|---------|----------|---------|----------|----------|
| 소규모 | 1-3명 | 20-50 | GitHub Actions (무료) | $0 |
| 중규모 | 4-10명 | 50-150 | GitHub Actions + Cypress Free | $0 |
| 대규모 | 10+명 | 150+ | GitHub Actions + Cypress Business | $75/월 |

---

## 9. 모니터링 및 알림

### 9.1 메트릭 수집

| 메트릭 | 수집 방법 | 주기 | 목표 |
|--------|----------|------|------|
| 테스트 실행 시간 | GitHub Actions logs | 매 실행 | < 15분 |
| 성공률 | Cypress Dashboard | 매 실행 | > 95% |
| Flakiness 비율 | Cypress Dashboard | 주간 | < 5% |
| 커버리지 (플로우) | 수동 추적 | 월간 | > 80% |

### 9.2 알림 설정

**Slack 통합** (GitHub Actions):

```yaml
- name: Notify Slack on failure
  if: failure()
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    text: 'E2E Tests Failed on ${{ github.ref }}'
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

**이메일 알림**:
- GitHub Actions 기본 기능 활용
- 실패 시에만 알림 (성공은 불필요)

### 9.3 대시보드 (선택 사항)

| 도구 | 용도 | 비용 |
|------|------|------|
| Cypress Dashboard | 테스트 결과 시각화 | $0 (Free) |
| GitHub Actions UI | CI/CD 파이프라인 모니터링 | $0 |
| Grafana + Prometheus | 커스텀 메트릭 (고급) | $0 (오픈소스) |

---

## 10. 보안 및 권한 관리

### 10.1 Secret 관리

| Secret | 용도 | 저장 위치 | 접근 권한 |
|--------|------|----------|----------|
| `CYPRESS_RECORD_KEY` | Cypress Cloud 인증 | GitHub Secrets | CI/CD only |
| `SLACK_WEBHOOK` | Slack 알림 | GitHub Secrets | CI/CD only |
| `GOOGLE_CLIENT_ID` | OAuth Mock | Repository | 개발자 + CI/CD |
| `KAKAO_API_KEY` | Kakao Maps Mock | Repository | 개발자 + CI/CD |

### 10.2 권한 정책

| 역할 | 권한 | 비고 |
|------|------|------|
| 개발자 | Read + Write (PR) | 테스트 실행 가능 |
| Maintainer | Admin (Settings) | CI/CD 설정 변경 |
| Bot (CI/CD) | Read + Status | 체크 결과 보고 |

---

## 11. 재해 복구 계획 (Disaster Recovery)

### 11.1 백업 전략

| 항목 | 백업 주기 | 보관 기간 | 복구 시간 목표 (RTO) |
|------|----------|----------|---------------------|
| 테스트 코드 | 매 커밋 (Git) | 영구 | < 1분 |
| 설정 파일 | 매 커밋 (Git) | 영구 | < 1분 |
| CI/CD 워크플로우 | 매 커밋 (Git) | 영구 | < 5분 |
| 아티팩트 (비디오) | 실패 시 | 7일 | 복구 불필요 |

### 11.2 장애 시나리오 및 대응

| 장애 유형 | 영향 | 복구 방법 | RTO |
|----------|------|----------|-----|
| GitHub Actions 다운 | CI/CD 중단 | 로컬 테스트로 대체 | 0분 (즉시) |
| Cypress Cloud 다운 | 대시보드 접근 불가 | 로컬 실행 (대시보드 없이) | 0분 |
| npm Registry 다운 | 의존성 설치 실패 | 캐시 활용 또는 대기 | 30분 |
| 브라우저 업데이트 문제 | 테스트 실패 | 이전 버전으로 롤백 | 1시간 |

---

## 12. 참고 자료

- [E2E 테스트 계획](./E2E_TEST_PLAN.md)
- [E2E 도구 비교 분석](./E2E_TESTING_EVALUATION.md)
- [TESTING.md - E2E 테스트 섹션](../TESTING.md#e2e-테스트-end-to-end-tests)
- [GitHub Actions 문서](https://docs.github.com/en/actions)
- [Cypress Cloud 문서](https://docs.cypress.io/guides/cloud/introduction)
- [Playwright CI/CD 가이드](https://playwright.dev/docs/ci)

---

**문서 작성자**: Claude Code (AI Assistant)
**최종 업데이트**: 2025-11-02
**문서 버전**: 1.0
