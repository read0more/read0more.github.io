/**
 * GA4 로 보내도 되는 검색어 목록. 여기 없는 검색어는 글자를 보내지 않고 결과 수만 센다.
 * 글이 아직 없는 주제도 넣어 두면 결과 0건인 키워드를 글감 후보로 볼 수 있다.
 * 공백으로 나누며, 키워드는 소문자로 띄어쓰기 없이 적는다.
 */
const SEARCH_KEYWORDS: ReadonlySet<string> = new Set(
  `
  html css javascript 자바스크립트 typescript 타입스크립트
  java 자바 jvm jni ffm ffmapi node node.js nodejs python 파이썬 go rust

  react 리액트 next next.js nextjs 넥스트 vue 뷰 svelte angular astro remix
  reactnative spring 스프링 redux zustand jotai reactquery tanstackquery
  graphql tailwind tailwindcss sandpack giscus

  hook hooks 훅 usestate useeffect usememo usecallback suspense
  hydration 하이드레이션 렌더링 ssr ssg isr rsc 서버컴포넌트 servercomponents
  상태관리 캐시 캐싱

  애니메이션 animation 스크롤 scroll 바텀시트 bottomsheet 다크모드 darkmode
  접근성 a11y 디자인시스템 이미지 웹뷰 webview safari 사파리 ios android
  안드로이드 pwa seo websocket 웹소켓

  테스트 test testing tdd e2e vitest jest playwright cypress msw rtl
  storybook 스토리북 a/b테스트 ab테스트

  빌드도구 vite webpack 웹팩 turbopack turborepo esbuild 모노레포 monorepo
  eslint prettier git github githubactions ci cd docker 도커
  kubernetes 쿠버네티스 aws vercel

  아키텍처 fsd 리팩토링 피처플래그 featureflag 개발문화
  성능 performance 최적화 lcp cls inp webvitals
  ai llm mcp claude claudecode codex cursor ga4 인증 auth 보안
  `
    .trim()
    .split(/\s+/),
);

/** 검색어 전체가 등록된 키워드와 같으면 그 키워드를, 아니면 undefined 를 돌려준다. */
export function findSearchKeyword(term: string): string | undefined {
  const keyword = term.toLowerCase().replace(/\s+/g, "");
  return SEARCH_KEYWORDS.has(keyword) ? keyword : undefined;
}
