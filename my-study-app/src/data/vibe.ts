import data from './vibe.projects.json';
import type { VibeKind } from '../utils/vibe';

/**
 * 바이브 코딩 프로젝트 스키마
 * (JSON Schema 정의: ./vibe.schema.json, 데이터: ./vibe.projects.json)
 */
export interface VibeProject {
  /** 프로젝트 이름 */
  name: string;
  /** 프로젝트 설명 */
  description: string;
  /** 종류를 직접 정할 때만 — 없으면 techStack으로 가른다 (utils/vibe.ts의 vibeKind) */
  kind?: VibeKind;
  /** 기술 스택 (여러 개 가능) */
  techStack: string[];
  /** 사용한 AI 도구 (여러 개 가능) */
  ai?: string[];
  /** GitHub 링크 */
  github?: string;
  /** 기타 링크 (라이브/데모 등) */
  link?: string;
  /** npm 패키지 링크 */
  npm?: string;
}

// JSON의 kind는 string으로 읽히므로 단언한다 — 값의 범위는 vibe.schema.json의 enum이 지킨다
export const VIBE_PROJECTS = data.projects as VibeProject[];
