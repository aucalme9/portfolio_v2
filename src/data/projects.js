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
//     - cover          : 썸네일 · 영상 재생 전 이미지로 쓰는 대표 이미지 1장 (스틸컷 중 하나를 그대로 지정해도 됨)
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
    year: '2024',                  // 제작 연도 (비우면 숨김)
    categoryLabel: t('Client Work / Audio Reactive Visual', 'Client Work / Audio Reactive Visual'),
    tools: ['TouchDesigner', 'Blender', 'Polycam', 'RealityScan', 'Video Editing'],
    role: t(
      '비주얼 전담 — 오디오는 클라이언트가 작곡',
      'Sole visual artist — the audio was composed by the client',
    ),
    title: t('OUTSOURCING PROJECT', 'OUTSOURCING PROJECT'),
    subtitle: t(
      '음원 〈PERSONA〉를 위한 오디오 리액티브 비주얼',
      'Audio-reactive visuals for the track 〈PERSONA〉',
    ),
    nextProject: 'award-project',
    cover: '/assets/projects/outsourcing/result/still-02.jpg',
    gallery: [
      '/assets/projects/outsourcing/result/still-01.jpg',
      '/assets/projects/outsourcing/result/still-02.jpg',
      '/assets/projects/outsourcing/result/still-03.jpg',
      '/assets/projects/outsourcing/result/still-04.jpg',
    ],
    video: {                 // 하이라이트(47초 mp4) / 전체 버전(5분 57초 유튜브)을 버튼으로 전환
      src: '/assets/projects/outsourcing/result/outsourcing-highlight.mp4',
      poster: '/assets/projects/outsourcing/result/still-02.jpg',
      youtubeId: 'qxnLMa3DgAw',   // https://youtu.be/qxnLMa3DgAw
    },
    // 프로세스 노드 그래프 (상세 FIG.C) — col: 가로 칸(0부터), row: 세로 줄(0부터)
    flow: {
      nodes: [
        { id: 'stem', label: 'STEM FILES', sub: t('클라이언트 음원 · 스템 분리 수령', 'Client track, received as stems'), col: 0, row: 0, type: 'source' },
        { id: 'scan', label: '3D SOURCE', sub: t('Polycam · RealityScan 3D 스캔', 'Polycam / RealityScan 3D scans'), col: 0, row: 2, type: 'source' },
        { id: 'audio', label: 'AUDIO ANALYSIS', sub: t('스템별 레벨 · 주파수 → 반응 값', 'Per-stem level & frequency → drivers'), col: 1, row: 0, type: 'process' },
        { id: 'geo', label: 'FORM', sub: t('무형 → 인물 실루엣', 'Formless → human silhouette'), col: 1, row: 2, type: 'process' },
        { id: 'seq', label: 'SEQUENCE MAP', sub: t('시퀀스별 비주얼 전환 · TouchDesigner', 'Visual per sequence · TouchDesigner'), col: 2, row: 1, type: 'process' },
        { id: 'lofi', label: 'LO-FI RENDER', sub: t('의도적 저해상도 · 깨진 질감', 'Deliberately low-res, broken texture'), col: 3, row: 1, type: 'process' },
        { id: 'out', label: 'DELIVERY', sub: t('FHD / QHD · 1:1 · 16:9', 'FHD / QHD · 1:1 · 16:9'), col: 4, row: 1, type: 'output' },
      ],
      edges: [['stem', 'audio'], ['scan', 'geo'], ['audio', 'seq'], ['geo', 'seq'], ['seq', 'lofi'], ['lofi', 'out']],
    },
    fields: {
      overview: t(
        '클라이언트 음원 〈PERSONA〉를 위한 오디오 리액티브 비주얼. 음원 자체의 변화 폭이 크지 않아 스템 파일을 따로 받아, 여러 요소가 각각 반응하도록 설계해 더 다양한 움직임과 풍부한 볼거리를 만들었습니다.',
        'Audio-reactive visuals for the client’s track 〈PERSONA〉. Because the track itself has little dynamic variation, I worked from separate stem files so that multiple elements could each respond, producing more varied motion and a richer visual experience.',
      ),
      concept: t(
        '제목 〈PERSONA〉에 맞춰 형체 없는 상태에서 사람의 실루엣으로 변해 가는 흐름을 요청받았고, 직관적으로 읽히는 3D 소스로 이를 표현했습니다. 의도적으로 화질을 낮춰 깨진 듯한 질감의 렌더를 만들었습니다.',
        'Following the title 〈PERSONA〉, the brief asked for a shift from formlessness into a human silhouette, which I expressed with intuitive, readable 3D sources. The render was deliberately degraded to give it a broken, glitched texture.',
      ),
      result: t(
        '음원 길이와 같은 영상 · FHD / QHD 두 가지 해상도 · 인스타그램·스포티파이 썸네일용 1:1 · 유튜브용 16:9 납품.',
        'Delivered at the full length of the track · in FHD and QHD · as 1:1 for Instagram / Spotify thumbnails and 16:9 for YouTube.',
      ),
      keyWork: [
        t('클라이언트가 정한 시퀀스마다 서로 다른 비주얼 구성', 'A different visual for each sequence defined by the client'),
        t('스템 파일을 따로 받아 여러 요소가 각기 반응하도록 구성 — 다양한 반응과 움직임으로 풍부한 볼거리 연출', 'Separate stem files drive different elements independently — more varied reactions and motion for a richer visual'),
        t('무형에서 사람 실루엣으로 변하는 전개', 'A progression from formlessness into a human silhouette'),
        t('의도적으로 해상도를 낮춘 깨진 질감의 렌더', 'A deliberately low-resolution, broken-texture render'),
        t('3D 소스: Polycam · RealityScan 스캔 데이터', '3D sources: Polycam / RealityScan scan data'),
      ],
    },
  },

  // ── 02 — AWARD PROJECT ──────────────────────────────────────────────
  {
    id: 'award-project',
    slug: 'award-project',
    index: '02',
    year: '2024',
    categoryLabel: t('Competition / Award', 'Competition / Award'),
    tools: ['TouchDesigner', 'Polycam'],
    role: t('개인 작업 — 처음부터 끝까지 단독 제작', 'Solo work — made entirely by myself from start to finish'),
    title: t('AWARD PROJECT', 'AWARD PROJECT'),
    subtitle: t(
      'DREAM BIG ART GALLERY 제3회 미디어아트 어워드 창의상 수상작',
      'Creativity Award, 3rd DREAM BIG ART GALLERY Media Art Award',
    ),
    nextProject: 'graduation-exhibition',
    cover: '/assets/projects/award/result/still-03.jpg',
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
      poster: '/assets/projects/award/result/still-03.jpg',
    },
    flow: {
      nodes: [
        { id: 'scan', label: 'POLYCAM SCAN', sub: t('3D 스캔 데이터 수집', 'Capturing 3D scan data'), col: 0, row: 1, type: 'source' },
        { id: 'pc', label: 'POINT CLOUD', sub: t('스캔 → 점 데이터 변환', 'Scan → point data'), col: 1, row: 1, type: 'process' },
        { id: 'inst', label: 'INSTANCING', sub: t('TouchDesigner 포인트 렌더', 'Point rendering in TouchDesigner'), col: 2, row: 0, type: 'process' },
        { id: 'gaze', label: 'GAZE CAMERA', sub: t('고흐의 시선을 빌린 시점 설계', 'Viewpoint borrowing Van Gogh’s gaze'), col: 2, row: 2, type: 'process' },
        { id: 'comp', label: 'COMPOSITE', sub: t('빛 · 움직임 · 장면 구성', 'Light, motion and scene'), col: 3, row: 1, type: 'process' },
        { id: 'film', label: 'FILM', sub: t('영상 출력 · 창의상 수상', 'Final film · Creativity Award'), col: 4, row: 1, type: 'output' },
      ],
      edges: [['scan', 'pc'], ['pc', 'inst'], ['pc', 'gaze'], ['inst', 'comp'], ['gaze', 'comp'], ['comp', 'film']],
    },
    fields: {
      // [내용수정] 주요 작업은 추후 작성 예정 — 받으면 교체
      overview: t(
        'DREAM BIG ART GALLERY 제3회 미디어아트 어워드 창의상 수상작(개인). 반 고흐의 시선을 빌려, TouchDesigner와 Polycam 3D 스캔 데이터로 제작한 포인트 클라우드 영상입니다.',
        'Winner of the Creativity Award (solo) at the 3rd DREAM BIG ART GALLERY Media Art Award — a point-cloud film made with TouchDesigner and Polycam 3D scan data, borrowing the gaze of Vincent van Gogh.',
      ),
      // 작품 설명 (공모전 출품 원문)
      statement: t(
        '어쩌면 존재했을지도 모를, 혹은 역사에 기록될 만한 사건이 되었을지도 모르는 시간대를 그의 시각을 빌려 표현한 작품이다. 그는 현재의 모습을 가장 찬란하게 바라볼 수 있는 눈을 지닌 존재라 생각된다. 만약 그가 조금 더 나은 세상에 태어났거나, 더 발전된 시간대에 살았다면 더욱 아름다운 시선으로 가장 찬란히 빛나는 작품을 만들어냈을지도 모른다. 본 작업은 감히 그의 시야를 모방하고 시선을 인용하여, 존재했을지도 모를 순간과 가능성의 장면을 표현하고자 하였다.',
        'A work that portrays, through his eyes, a time that may once have existed — or might have become an event worth recording in history. I believe he is someone with eyes that can see the present at its most radiant. Had he been born into a slightly better world, or lived in a more advanced time, he might have created even more radiant works through an even more beautiful gaze. This work dares to imitate his field of view and borrow his gaze, to depict moments that may have existed and scenes of possibility.',
      ),
      keyWork: [
        t('Polycam 3D 스캔 데이터를 포인트 클라우드로 변환', 'Converting Polycam 3D scan data into a point cloud'),
        t('TouchDesigner 기반 비주얼 제작', 'Building the visuals in TouchDesigner'),
        t('제3회 DREAM BIG ART GALLERY 미디어아트 어워드 출품 · 창의상 수상', 'Submitted to the 3rd DREAM BIG ART GALLERY Media Art Award — Creativity Award'),
      ],
    },
  },

  // ── 03 — GRADUATION EXHIBITION ──────────────────────────────────────
  {
    id: 'graduation-exhibition',
    slug: 'graduation-exhibition',
    index: '03',
    year: '2025',
    categoryLabel: t('Exhibition Visual / Interactive Installation', 'Exhibition Visual / Interactive Installation'),
    tools: ['TouchDesigner', 'Kinect', 'Video Editing'],
    role: t(
      '전시 프로그램 중 영상 파트 전담',
      'Sole lead of the video part of the exhibition programme',
    ),
    title: t('GRADUATION EXHIBITION', 'GRADUATION EXHIBITION'),
    subtitle: t(
      '2025 협성대학교 실내디자인학과 졸업전시회 — 전시 영상',
      '2025 Hyupsung University Interior Design graduation exhibition — exhibition video',
    ),
    nextProject: 'outsourcing-project', // 마지막 → 첫 프로젝트로 순환
    cover: '/assets/projects/graduation/result/still-02.jpg',
    gallery: [
      '/assets/projects/graduation/result/still-01.jpg',
      '/assets/projects/graduation/result/still-02.jpg',
      '/assets/projects/graduation/result/still-03.jpg',
      '/assets/projects/graduation/result/still-04.jpg',
      '/assets/projects/graduation/result/still-05.jpg',
    ],
    video: {                 // 전시 영상 2편(각 15초, 1080p·60fps) — 썸네일 카드로 전환, 이어서 재생
      src: ['/assets/projects/graduation/result/graduation-1.mp4', '/assets/projects/graduation/result/graduation-2.mp4'],
      thumbs: ['/assets/projects/graduation/result/still-02.jpg', '/assets/projects/graduation/result/still-04.jpg'],   // 카드 썸네일
      poster: '/assets/projects/graduation/result/still-02.jpg',
    },
    flow: {
      nodes: [
        { id: 'visitor', label: 'VISITOR', sub: t('자유롭게 오가는 관람객 동선', 'Visitors moving freely through'), col: 0, row: 0, type: 'source' },
        { id: 'kinect', label: 'KINECT', sub: t('신체 · 움직임 인식', 'Body and motion tracking'), col: 1, row: 0, type: 'process' },
        { id: 'td', label: 'TOUCHDESIGNER', sub: t('노트북 · 움직임 → 영상 매핑', 'Laptop · motion → visual mapping'), col: 2, row: 0, type: 'process' },
        { id: 'visual', label: 'VISUAL', sub: t('움직임에 반응하는 영상', 'Visuals responding to movement'), col: 3, row: 0, type: 'process' },
        { id: 'proj', label: 'UST PROJECTOR', sub: t('초단초점 · 가림 최소화', 'Ultra-short-throw · minimal occlusion'), col: 4, row: 0, type: 'output' },
      ],
      // 마지막 → 처음: 투사된 영상을 보고 관람객이 다시 움직이는 순환
      edges: [['visitor', 'kinect'], ['kinect', 'td'], ['td', 'visual'], ['visual', 'proj'], ['proj', 'visitor']],
    },
    fields: {
      overview: t(
        '2025 협성대학교 실내디자인학과 졸업전시회의 전시 디자인 요소 중 영상 파트. 관람객이 자유롭게 오가는 공간에 맞춰 영상을 기획하고 설치·운영까지 전담했습니다.',
        'The video part of the exhibition design for the 2025 Hyupsung University Interior Design graduation show. I planned the video for a space where visitors move freely, and handled installation and operation myself.',
      ),
      process: t(
        '프로젝터 1대 · Kinect 센서 1대 · 노트북 1대로 구성. 사람들이 자유롭게 지나다니는 동선 위에 설치되기 때문에, 관람객이 화면을 가리지 않도록 초단초점 프로젝터를 선택했습니다.',
        'Set up with one projector, one Kinect sensor and one laptop. Because it sat on a route people walk through freely, I chose an ultra-short-throw projector so visitors would not block the image.',
      ),
      keyWork: [
        t('졸업전시 영상 기획 및 제작', 'Planning and producing the exhibition video'),
        t('Kinect 센서를 활용한 관람객 인식', 'Sensing visitors with a Kinect sensor'),
        t('통행이 자유로운 동선을 고려한 초단초점 프로젝션 설계', 'Ultra-short-throw projection designed around free-flowing foot traffic'),
        t('현장 설치 및 전시 기간 운영', 'On-site installation and operation during the exhibition'),
      ],
    },
  },
]

// slug(URL) 로 프로젝트 하나를 찾아 반환 — 상세 페이지에서 사용. (수정 불필요)
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}
