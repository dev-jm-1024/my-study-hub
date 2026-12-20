/** 주제별 수료 배지 — 자료실 목록 위에 이미지로 바로 보여 준다(문서가 아니라 받기·미리보기·문서 수에 넣지 않는다).
 *  이미지는 원본 PDF 배지를 잘라 public/badges/에 둔 것 (아래 흰 띠의 검증 문구는 잘라 내고 verifyUrl 링크로 대신한다) */
export interface Badge {
  title: string;
  issuer: string;
  /** 발급일 YYYY-MM-DD */
  issuedAt: string;
  image: string;
  /** 이미지 실제 크기 — 자리를 먼저 잡아 불러오는 동안 화면이 밀리지 않게 */
  width: number;
  height: number;
  verifyUrl: string;
}

export const BADGES: Record<string, Badge[]> = {
  'claude-academy': [
    {
      title: 'Claude Code 101',
      issuer: 'Claude Academy',
      issuedAt: '2026-12-01',
      image: '/badges/claude-code-101.webp',
      width: 1200,
      height: 768,
      verifyUrl: 'https://academy.claude.com/verify/8940f492a15d4712eb8268985d11136d',
    },
  ],
};
