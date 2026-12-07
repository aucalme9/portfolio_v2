// ============================================================================
//  프로젝트 데이터 (portfolio_v2 — 외주 / 수상 / 졸업전시 3개만 수록)
//  이 파일의 값만 교체하면 홈 · 목록 · 상세 페이지 전체에 자동 반영됩니다.
//
//  ── 무엇을 어디서 바꾸나 ──────────────────────────────────────────────
//   [내용수정]   title / subtitle / categoryLabel / fields.* 의 따옴표 안 텍스트 (ko·en 각각)
//   [분류값]     year / nextProject(다음 프로젝트 slug)
//   [미디어첨부] cover / gallery[] / video 의 경로·ID 값
//   [항목 추가]  { ... } 블록을 통째로 복사해 배열에 붙이면 프로젝트가 늘어납니다.
//   * year / role 처럼 비워둔('') 값은 화면에서 자동으로 숨겨집니다.
//
//  ── 상세 페이지 본문 (src/pages/ProjectDetail.jsx 가 이 순서로 렌더) ──
//     번호는 실제로 표시되는 섹션만 세서 자동으로 매겨집니다.
//       핵심 내용   fields.overview
//       주요 작업   fields.keyWork[]   (한 줄씩)
//       Tools       tools[]
//     ※ 넣으면 자동으로 추가 표시 (선택): fields.concept / fields.process / fields.result,
//        role ({ ko, en })
//
//  ── 이미지 / 영상 파일 넣는 위치 [미디어첨부] ────────────────────────
//   public/assets/projects/<폴더>/{cover|process|result}/파일명
//     폴더: outsourcing (외주) / award (수상) / graduation (졸업전시)
//   경로는 '/assets/projects/award/result/still-01.jpg' 처럼 public 다음부터 적습니다.
//     - cover          : 카드 썸네일용 대표 이미지 1장
//     - gallery[]      : 상세 페이지 스틸컷 (여러 장, 순서대로 표시)
//     - video.youtubeId: 유튜브 '보기' URL 의  v=  뒤 11자리 값만
//     - video.src      : 유튜브 대신 사이트에 직접 올린 mp4 (100MB 이하). poster = 재생 전 이미지
//   * 파일이 없거나 경로가 틀리면 자동으로 NO_SIGNAL 플레이스홀더로 대체됩니다.
// ============================================================================

// 한 줄 텍스트 (ko/en) 줄임 헬퍼
const t = (ko, en) => ({ ko, en })

export const projects = [
  // ── 01 — OUTSOURCING PROJECT (아래 블록이 다른 프로젝트의 작성 템플릿) ──
  {
    id: 'outsourcing-project',
    slug: 'outsourcing-project',   // URL: /projects/outsourcing-project
    index: '01',                   // 화면에 보이는 번호 (P.01)
    year: '',                      // 제작 연도 (비우면 숨김)
    categoryLabel: t('Client Work / Commercial Visual', 'Client Work / Commercial Visual'),
    tools: ['TouchDesigner', 'Blender', 'Video Editing'],
    role: t('', ''),
    title: t('OUTSOURCING PROJECT', 'OUTSOURCING PROJECT'),
    subtitle: t('외부 의뢰 영상 및 비주얼 제작', 'Commissioned video and visual production'),
    nextProject: 'award-project',
    cover: '/assets/projects/outsourcing/cover/cover.jpg',
    gallery: [],
    video: { youtubeId: '' },
    fields: {
      overview: t(
        '외부 의뢰를 받아 수행한 영상 및 비주얼 제작 프로젝트.',
        'A video and visual production project commissioned by an external client.',
      ),
      keyWork: [
        t('클라이언트 요구사항 분석', 'Analyzing client requirements'),
        t('프로젝트 콘셉트 및 시각 방향 설정', 'Setting the project concept and visual direction'),
        t('의뢰 목적에 맞는 영상 콘텐츠 제작', 'Producing video content that fits the brief'),
        t('결과물 납품', 'Final delivery'),
      ],
    },
  },

  // ── 02 — AWARD PROJECT ──────────────────────────────────────────────
  {
    id: 'award-project',
    slug: 'award-project',
    index: '02',
    year: '',
    categoryLabel: t('Competition / Award', 'Competition / Award'),
    tools: ['[Tools TBD]'], // [내용수정] 실제 사용 도구에 따라 기재
    role: t('', ''),
    title: t('AWARD PROJECT', 'AWARD PROJECT'),
    subtitle: t('공모전 출품 및 수상 프로젝트', 'Competition entry and award-winning project'),
    nextProject: 'graduation-exhibition',
    cover: '/assets/projects/award/cover/cover.jpg',
    gallery: [
      '/assets/projects/award/result/still-01.jpg',
      '/assets/projects/award/result/still-02.jpg',
      '/assets/projects/award/result/still-03.jpg',
      '/assets/projects/award/result/still-04.jpg',
      '/assets/projects/award/result/still-05.jpg',
    ],
    video: {                 // 사이트에 올린 영상 파일 (1280×720 · 60fps · 1분). 유튜브 고화질 링크가 생기면 youtubeId 에 추가
      youtubeId: '',
      src: '/assets/projects/award/result/award.mp4',
      poster: '/assets/projects/award/cover/cover.jpg',
    },
    fields: {
      overview: t('공모전 출품 및 수상 프로젝트.', 'A project entered in a competition and awarded.'),
      keyWork: [
        t('공모전 주제 분석 및 아이디어 구체화', 'Analyzing the competition brief and developing the idea'),
        t('시각적 콘셉트 및 결과물 제작', 'Creating the visual concept and final work'),
        t('출품 및 수상', 'Submission and award'),
      ],
    },
  },

  // ── 03 — GRADUATION EXHIBITION ──────────────────────────────────────
  {
    id: 'graduation-exhibition',
    slug: 'graduation-exhibition',
    index: '03',
    year: '',
    categoryLabel: t('Exhibition Visual / Motion Graphics', 'Exhibition Visual / Motion Graphics'),
    tools: ['Blender', 'TouchDesigner', 'Video Editing'],
    role: t('', ''),
    title: t('GRADUATION EXHIBITION', 'GRADUATION EXHIBITION'),
    subtitle: t('졸업전시 영상 및 공간 기반 비주얼 콘텐츠', 'Video and spatial visual content for a graduation exhibition'),
    nextProject: 'outsourcing-project', // 마지막 → 첫 프로젝트로 순환
    cover: '/assets/projects/graduation/cover/cover.jpg',
    gallery: [],
    video: { youtubeId: '' },
    fields: {
      overview: t(
        '졸업전시를 위한 영상 및 공간 기반 비주얼 콘텐츠 제작.',
        'Producing video and space-based visual content for a graduation exhibition.',
      ),
      keyWork: [
        t('졸업전시 영상 기획 및 제작', 'Planning and producing the exhibition video'),
        t('전시 환경에 적합한 영상 구성', 'Composing the video to suit the exhibition environment'),
        t('공간과 영상의 시각적 관계 고려', 'Considering the visual relationship between space and image'),
        t('최종 전시 콘텐츠 구현', 'Delivering the final exhibition content'),
      ],
    },
  },
]

// slug(URL) 로 프로젝트 하나를 찾아 반환 — 상세 페이지에서 사용. (수정 불필요)
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}

// 카드용 메타 한 줄: YEAR · CATEGORY · ROLE (빈 값은 건너뜀) (수정 불필요)
export function metaLine(project, lang, { tools = false } = {}) {
  return [
    project.year,
    project.categoryLabel?.[lang],
    tools ? project.tools.join(', ') : '',
    project.role?.[lang],
  ]
    .filter(Boolean)
    .join(' · ')
}
