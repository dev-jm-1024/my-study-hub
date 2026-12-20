/* 주제(카테고리) 공통 표시 헬퍼 — 홈 / 사이드바 / 다운로드에서 공유 */
import type { CSSProperties } from 'react';
import { STACK } from './stacks';

/* 2글자 모노그램 배지 */
export const BADGE: Record<string, string> = {
  api: 'Ap', spring: 'Sp', java: 'Jv', kotlin: 'Kt', linux: 'Lx', jsp: 'Jp',
  mysql: 'My', mongodb: 'Mo', oop: 'OO', 'system-design': 'Sd', 'software-architecture': 'Sa', kafka: 'Kf', network: 'Nw',
  webserver: 'Ws', docker: 'Dk', querydsl: 'Qd', 'claude-academy': 'Cl', JUnit: 'Ju', exception: 'Ex',
};

/* 주제별 한 줄 설명 */
export const DESC: Record<string, string> = {
  api: 'REST · GraphQL · gRPC · WebSocket',
  spring: 'DI · 부트 · Security · REST API',
  java: '람다 · 스트림 · Optional · 컬렉션',
  kotlin: '문법 · 널 안정성 · 컬렉션',
  linux: '명령어 · 파일시스템 · 권한',
  jsp: '서블릿 · JDBC · 세션 · JSTL',
  mysql: '인덱스 · 트랜잭션 · JOIN',
  mongodb: '도큐먼트 모델 · 시작하기',
  oop: '절차지향 vs 객체지향 · SOLID',
  'system-design': '규모 확장 · DNS · 캐시 · CDN',
  'software-architecture': '아키텍처 차원 · 설계 · 트레이드오프',
  kafka: '이벤트 스트리밍 · 개념과 구조',
  network: 'OSI 7계층 · 프로토콜',
  webserver: 'Nginx vs Apache',
  docker: '가상화 · 컨테이너',
  querydsl: 'Q타입 · 동적 쿼리',
  'claude-academy': 'Claude Code · 컨텍스트 · 서브 에이전트 · 스킬',
  JUnit: '단위 테스트 기초',
  exception: '예외 설계 · 핸드북',
};

/* 한글 검색 별칭 — 이름/설명/그룹이 영문이라 한글 검색어가 안 걸리는 경우 보완 */
export const ALIASES: Record<string, string[]> = {
  spring: ['스프링', '스프링부트'],
  java: ['자바'],
  kotlin: ['코틀린'],
  linux: ['리눅스'],
  oop: ['객체지향'],
  'system-design': ['대규모', '시스템 설계', '시스템디자인'],
  'software-architecture': ['아키텍처', '소프트웨어 아키텍처'],
  kafka: ['카프카'],
  network: ['네트워크'],
  webserver: ['웹서버', '웹 서버'],
  docker: ['도커', '컨테이너'],
  'claude-academy': ['클로드', '클로드 아카데미', '클로드 코드', 'Claude Code', 'AI'],
  exception: ['예외', '예외처리'],
};

/* 홈/사이드바 그룹 노출 순서 */
export const GROUP_ORDER = ['프로그래밍', '프레임워크', '데이터베이스', '인프라', '아키텍처', 'AI', '테스팅'];

/* 배지 라벨 (매핑 없으면 이름 앞 2글자) */
export const badgeLabel = (key: string, name: string) => BADGE[key] ?? name.slice(0, 2);

/* 주제 색을 CSS 변수(--topic)로만 넘긴다 — 색이 없는 주제는 CSS의 폴백.
   대표 타일·주제 행·히어로 배지 무리가 같은 색을 쓰도록 STACK이 단일 출처 */
export const topicStyle = (key: string): CSSProperties => ({ '--topic': STACK[key]?.color }) as CSSProperties;

/* 자료실 페이징 전역 설정 — 값은 constants/ui가 단일 출처, 기존 import 경로 호환용 re-export */
export { DOWNLOAD_PAGE_SIZE } from '../constants/ui';
