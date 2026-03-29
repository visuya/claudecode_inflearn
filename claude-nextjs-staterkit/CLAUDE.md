# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙
- 기본 응답 언어: 한국어
- 코드 주석: 한국어로 작성
- 커밋 메시지: 한국어로 작성
- 변수명/함수명: 영어 (코드 표준 준수)

## 명령어

```bash
npm run dev      # Turbopack 기반 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # ESLint 검사
```

shadcn/ui 컴포넌트 추가:
```bash
npx shadcn@latest add <component-name>
```

## 아키텍처 개요

### 라우트 구조
Next.js App Router 기반, 두 개의 라우트 그룹으로 분리:

- `(auth)` — 인증 페이지 (가운데 정렬 레이아웃). 현재: `/login`
- `(dashboard)` — 대시보드 페이지 (사이드바 + 상단 네비게이션 레이아웃). 현재: `/dashboard`, `/settings`
- 루트 `/`는 `/dashboard`로 자동 리다이렉트

### 컴포넌트 구성
- `src/components/ui/` — shadcn/ui 컴포넌트 (직접 수정하지 않고 그대로 사용)
- `src/components/layout/` — 레이아웃 구성 요소 (`Sidebar`, `Navbar`, `UserNav`)
- `src/components/dashboard/` — 대시보드 전용 컴포넌트 (`StatsCard`, `RecentActivity`)

### 공통 모듈
- `src/types/index.ts` — 전역 TypeScript 타입 정의 (`NavItem`, `StatsCardProps`, `ActivityItem`)
- `src/lib/constants.ts` — 사이드바 메뉴(`navItems`, `navItemsBottom`), 사이트 설정(`siteConfig`)
- `src/lib/utils.ts` — `cn()` 유틸리티 함수 (Tailwind 클래스 병합)

### 기술 스택
- Next.js 15 (App Router, Turbopack)
- React 19
- TailwindCSS v4 (CSS Variables 방식, `src/app/globals.css`에 테마 정의)
- shadcn/ui — `new-york` 스타일, `zinc` 베이스 컬러
- lucide-react — 아이콘 라이브러리

### 경로 별칭
`@/` → `src/` (tsconfig paths 설정)
