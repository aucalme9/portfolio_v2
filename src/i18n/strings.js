// ============================================================================
//  UI 전역 텍스트 - 코드와 분리된 데이터 소스
//  실제 배포 시 이 파일만 수정하면 UI 전체 문구가 교체됩니다.
//
//  [내용수정] 표시가 있는 값의 따옴표 안 텍스트만 바꾸면 됩니다.
//    - ko: 한국어 문구 / en: 영어 문구 (KR·EN 토글에 각각 대응)
//    - 키 이름(예: label, body)이나 중괄호 구조는 건드리지 마세요.
//    - \n 은 줄바꿈입니다. (Hero 타이틀에서 사용)
// ============================================================================
export const strings = {
  // ── 이름 (상단바 좌측 로고 'PORTFOLIO / 이름') [내용수정] ─────────────
  profile: {
    name: '이재훈 (LEE JAEHOON)',
  },

  // ── 상단 내비게이션 메뉴 라벨 [내용수정] ──────────────────────────────
  //    메뉴 이름을 바꾸려면 아래 텍스트만 수정. (경로/라우팅은 App.jsx에서 관리)
  nav: {
    home: { ko: 'Home', en: 'Home' },
    projects: { ko: 'Projects', en: 'Projects' },
    about: { ko: 'About', en: 'About' },
    contact: { ko: 'Contact', en: 'Contact' },
  },

  // ── 상단바 라이트/다크 모드 버튼 [내용수정] ─────────────────────────
  theme: {
    light: { ko: 'LIGHT', en: 'LIGHT' },
    dark: { ko: 'DARK', en: 'DARK' },
    toLight: { ko: '라이트 모드로 전환', en: 'Switch to light mode' },
    toDark: { ko: '다크 모드로 전환', en: 'Switch to dark mode' },
  },

  // ── 홈 상단 히어로 영역 [내용수정] ───────────────────────────────────
  hero: {
    // 직함/역할 라벨 (작은 대문자 라인)
    eyebrow: { ko: 'MEDIA ARTIST / TECHNICAL ARTIST', en: 'MEDIA ARTIST / TECHNICAL ARTIST' },
    // 메인 카피 [내용수정] — \n 위치에서 줄이 나뉩니다. 줄 수는 자유롭게 조절 가능.
    title: {
      ko: '공간을 감각하고,\n시스템으로 구현한다.',
      en: 'Sensing space,\nimplemented as system.',
    },
    // 히어로 하단 설명 문단 [내용수정]
    description: {
      ko: 'Interior Design 기반의 공간적 사고를 바탕으로 Media Art와 기술 구현을 연결합니다.',
      en: 'Connecting media art and technical implementation, grounded in a spatial way of thinking from an interior design background.',
    },
  },

  // ── 프로젝트 상세 헤더의 메타 라벨 [내용수정] (값은 projects.js 의 year / category) ──
  projectMeta: {
    yearLabel: { ko: 'YEAR', en: 'YEAR' },
    categoryLabel: { ko: 'CATEGORY', en: 'CATEGORY' },
  },

  // ── About '05 CURRENTLY LEARNING' 섹션 항목 [내용수정] ─────────────────
  //    실제로 공부 중인 것만 넣어 주세요. 예: 'Projection Mapping', 'Media Server', 'Python for TouchDesigner'
  //    비워두면([]) 섹션이 숨겨지고, 뒤 섹션(WORKFLOW) 번호가 자동으로 당겨집니다.
  evolution: {
    exploring: ['Houdini', 'Unreal Engine'],
  },

  // ── About 페이지 [내용수정] ─────────────────────────────────────────
  about: {
    // 자기소개 본문 [내용수정]
    //  About 본문 3개(body / background / approach) 공통 표기법:
    //    \n = 줄바꿈,  **강조할 말** = 진한 글자로 강조 (문단당 1~2곳 권장)
    body: {
      ko: '공간에서 출발해 **실시간으로 반응하는 영상**을 만듭니다.\n소리와 움직임이 시각적 경험으로 바뀌는 과정을 설계하고,\n그 경험이 **실제 공간에서 안정적으로 작동하도록** 만드는 일에 관심을 두고 있습니다.',
      en: 'Starting from space, I make **visuals that respond in real time**.\nI design the process by which sound and movement turn into a visual experience,\nand I care about making that experience **run reliably in a real space**.',
    },
    // 6블록 구조 섹션 제목 [내용수정]
    profileLabel: { ko: 'PROFILE', en: 'PROFILE' },
    backgroundLabel: { ko: 'BACKGROUND', en: 'BACKGROUND' },
    approachLabel: { ko: 'APPROACH', en: 'APPROACH' },
    skillsLabel: { ko: 'SKILLS', en: 'SKILLS' },
    currentlyLearningLabel: { ko: 'CURRENTLY LEARNING', en: 'CURRENTLY LEARNING' },
    workflowLabel: { ko: 'WORKFLOW', en: 'WORKFLOW' },
    // BACKGROUND / APPROACH 본문 [내용수정]
    background: {
      ko: '실내디자인을 전공하며 공간과 동선, 도면으로 생각하는 법을 익혔습니다.\n이후 실시간 그래픽과 3D 툴을 스스로 익혀 **인터랙티브 설치와 오디오 리액티브 작업**으로 영역을 넓혀 왔습니다.\n현재는 도면 기반 실무를 하며 **반복 작업을 자동화하는 도구**를 만들고 있습니다.',
      en: 'Studying interior design taught me to think in space, circulation and drawings.\nI then taught myself real-time graphics and 3D tools, expanding into **interactive installations and audio-reactive work**.\nI currently work in drawing-based practice, building **tools that automate repetitive tasks**.',
    },
    approach: {
      ko: '좋은 결과물은 화면 안이 아니라 **현장에서 완성된다**고 생각합니다.\n공간의 조건과 관객의 움직임, 장비의 한계를 먼저 살피고, 그 안에서 가장 안정적으로 작동하는 방식을 찾습니다.\n테스트에서 무너지는 지점을 발견하면 방향을 바꾸는 것을 주저하지 않습니다.\n반복되는 과정은 **기준과 도구로 정리**해 누구나 같은 품질을 낼 수 있게 만듭니다.',
      en: 'I believe good work is **completed on site**, not on the screen.\nI first look at the conditions of the space, the movement of the audience and the limits of the equipment, and find the approach that runs most reliably within them.\nWhen testing reveals where things break, I do not hesitate to change direction.\nRepeated processes are **organized into standards and tools** so that anyone can deliver the same quality.',
    },
    // SKILLS — 역할별 그룹 (숙련도 % 표기 없음) [내용수정]
    skillGroups: [
      { label: { ko: 'DESIGN', en: 'DESIGN' }, items: ['Spatial Design', 'Visual Composition', 'Spatial Experience'] },
      { label: { ko: '3D / VISUAL', en: '3D / VISUAL' }, items: ['Blender', '3D Modeling', 'Visual Development'] },
      { label: { ko: 'REAL-TIME', en: 'REAL-TIME' }, items: ['TouchDesigner', 'Generative Visual', 'Audio Reactive'] },
      { label: { ko: 'TECHNICAL', en: 'TECHNICAL' }, items: ['AutoCAD', 'AutoLISP Automation', 'Kinect Interaction'] },
    ],
    // WORKFLOW — 작업 흐름 단계 + 한 줄 설명 [내용수정]
    workflow: [
      { step: 'IDEA', desc: { ko: '공간과 관객이 무엇을 느껴야 하는지부터 정합니다.', en: 'Define first what the space and the audience should feel.' } },
      { step: 'RESEARCH', desc: { ko: '설치 환경, 동선, 장비 조건을 확인합니다.', en: 'Check the installation environment, circulation and equipment conditions.' } },
      { step: 'DESIGN', desc: { ko: '공간 안의 배치와 상호작용 방식을 설계합니다.', en: 'Design the layout within the space and how the interaction works.' } },
      { step: '3D / VISUAL', desc: { ko: 'Blender로 오브젝트와 비주얼을 만듭니다.', en: 'Build objects and visuals in Blender.' } },
      { step: 'REAL-TIME SYSTEM', desc: { ko: 'TouchDesigner로 센서, 소리, 영상을 연결합니다.', en: 'Connect sensors, sound and video in TouchDesigner.' } },
      { step: 'TEST', desc: { ko: '실제 조건에서 인원과 환경을 바꿔 가며 테스트합니다.', en: 'Test under real conditions, changing crowd size and environment.' } },
      { step: 'ITERATION', desc: { ko: '무너지는 지점을 찾아 방식을 바꿉니다.', en: 'Find where it breaks and change the approach.' } },
      { step: 'RESULT', desc: { ko: '현장과 플랫폼 규격에 맞춰 완성합니다.', en: 'Finish to fit the site and platform specifications.' } },
    ],
  },

  // ── Contact 페이지 [내용수정] ────────────────────────────────────────
  contact: {
    label: { ko: 'CONTACT', en: 'CONTACT' },
    // 연락 안내 문단 [내용수정]
    body: {
      ko: '협업 및 채용 문의는 아래 채널로 연락 주세요.',
      en: 'For collaboration or hiring inquiries, please reach out via the channels below.',
    },
    // 실제 이메일 주소로 교체 [내용수정] — 화면 표시 + 메일 링크(mailto)에 함께 쓰입니다.
    email: 'acmnull@gmail.com',
    // SOCIAL / PORTFOLIO·VIDEO 링크 [내용수정][연락처 추가]
    //  label = 화면 표시 텍스트, href = 실제 주소. 줄을 추가/삭제하면 목록이 늘거나 줄어듭니다.
    linksLabel: { ko: 'ELSEWHERE', en: 'ELSEWHERE' },
    //  About 페이지 PROFILE 아래에도 같은 목록이 표시됩니다. handle = 주소 옆 짧은 표기
    links: [
      { label: 'Instagram', handle: '@acm._.abyss_', href: 'https://www.instagram.com/acm._.abyss_' },
      { label: 'YouTube', handle: '@aucalme9', href: 'https://www.youtube.com/@aucalme9' },
    ],
    // PDF 문서 바로가기 [내용수정] — 파일은 public/assets/docs/ (같은 이름으로 덮어쓰면 교체 · 바꾼 뒤 ?v= 날짜도 올려야 브라우저가 새 파일을 받음)
    docsLabel: { ko: 'DOCUMENTS', en: 'DOCUMENTS' },
    docs: [
      { label: 'Portfolio', desc: { ko: '포트폴리오', en: 'Selected works' }, href: '/assets/docs/LEE_JAEHOON_PORTFOLIO.pdf?v=20261217b' },
      { label: 'Resume', desc: { ko: '이력서 / 자기소개서', en: 'Resume / Cover letter' }, href: '/assets/docs/LEE_JAEHOON_RESUME.pdf?v=20261217b' },
    ],
  },

  // ── 프로젝트 상세 페이지의 섹션 제목 [내용수정] ─────────────
  //    각 프로젝트 본문 내용은 여기가 아니라 src/data/projects.js 에서 입력합니다.
  project: {
    keyWork: { ko: '주요 작업', en: 'Key Work' },
    statement: { ko: '작품 설명', en: 'Statement' },
    flow: { ko: 'PROCESS — 노드를 끌어 옮길 수 있습니다', en: 'PROCESS — drag the nodes' },
    concept: { ko: '콘셉트', en: 'Concept' },
    process: { ko: '진행 방식', en: 'Process' },
    result: { ko: '결과물', en: 'Deliverables' },
    role: { ko: '역할', en: 'Role' },
    tools: { ko: 'Tools', en: 'Tools' },
    // 상세 하단 "다음 프로젝트" 연결 블록
    nextProject: { ko: 'NEXT PROJECT', en: 'NEXT PROJECT' },
    view: { ko: 'VIEW PROJECT', en: 'VIEW PROJECT' },
    back: { ko: '← Projects', en: '← Projects' },
    // 영상 칸 (src/components/ProjectVideo.jsx)
    video: {
      highlight: { ko: '하이라이트', en: 'HIGHLIGHT' },
      full: { ko: '전체 영상 — YOUTUBE', en: 'FULL VERSION — YOUTUBE' },
      nowPlaying: { ko: '● NOW PLAYING', en: '● NOW PLAYING' },
      play: { ko: '▶ PLAY', en: '▶ PLAY' },
      empty: { ko: 'NO_SIGNAL — VIDEO LINK PENDING', en: 'NO_SIGNAL — VIDEO LINK PENDING' },
    },
    mappingLoading: { ko: 'LOADING MAPPING EXAMPLE…', en: 'LOADING MAPPING EXAMPLE…' },
  },

  // ── 프로젝트 상세 '맵핑 예시' (3D 뷰어) [내용수정] — 컴포넌트는 src/components/MappingStage.jsx
  mapping: {
    label: { ko: 'MAPPING EXAMPLE', en: 'MAPPING EXAMPLE' },
    intro: {
      ko: '이 영상을 실제 공간에 설치한다고 가정한 맵핑 예시입니다. 표면을 바꿔 가며 같은 영상이 어떻게 나뉘어 출력되는지 볼 수 있습니다.',
      en: 'A mapping example imagining this video installed in a real space. Switch surfaces to see how the same footage is split across screens.',
    },
    pixelMap: { ko: 'PIXEL MAP — 원본에서 각 화면으로 가는 영역', en: 'PIXEL MAP — which region goes to which screen' },
    surfaces: { ko: 'SURFACE', en: 'SURFACE' },
    hint: { ko: '드래그 · 회전  /  + − · 확대·축소', en: 'DRAG · ORBIT  /  + − · ZOOM' },
    reset: { ko: '시점 초기화', en: 'Reset view' },
    zoomIn: { ko: '확대', en: 'Zoom in' },
    zoomOut: { ko: '축소', en: 'Zoom out' },
    // DAY / NIGHT 전환 버튼 (우측 버튼 맨 아래)
    day: { ko: 'DAY', en: 'DAY' },
    night: { ko: 'NIGHT', en: 'NIGHT' },
    toDay: { ko: '낮 환경으로 전환', en: 'Switch to day' },
    toNight: { ko: '밤 환경으로 전환', en: 'Switch to night' },
    noWebgl: { ko: 'NO_SIGNAL — 이 브라우저에서는 3D 미리보기를 표시할 수 없습니다', en: 'NO_SIGNAL — 3D PREVIEW UNAVAILABLE IN THIS BROWSER' },
    sourceTest: { ko: 'SOURCE · TEST PATTERN', en: 'SOURCE · TEST PATTERN' },
    sourceMedia: { ko: 'SOURCE · PROJECT MEDIA', en: 'SOURCE · PROJECT MEDIA' },
    // 표면 3종 — 탭 이름 / 설명 / 고정 정보(미리보기 모델 기준)
    modes: {
      split: {
        tab: { ko: '분할 디스플레이', en: 'SPLIT DISPLAY' },
        name: { ko: 'Split LED Wall', en: 'Split LED Wall' },
        desc: {
          ko: '무대 백월 LED 4×2 패널과 좌우 세로 스크린. 한 장의 콘텐츠를 10개 화면으로 나눠 출력합니다.',
          en: 'A 4×2 LED back wall with two portrait side screens. One canvas is sliced across ten surfaces.',
        },
        facts: [
          { k: 'SURFACES', v: '10' },
          { k: 'LAYOUT', v: 'L + 4×2 + R' },
          { k: 'SCALE', v: '14.8 × 3.2 m' },
        ],
      },
      dome: {
        tab: { ko: '반구형 디스플레이', en: 'SPHERICAL DISPLAY' },
        name: { ko: 'Spherical Display', en: 'Spherical Display' },
        desc: {
          ko: '바깥 면 전체가 화면인 구형 구조물. 360° equirect 콘텐츠를 둘레를 따라 감싸 출력합니다.',
          en: 'A sphere whose entire exterior is a screen. 360° equirectangular content wraps around its surface.',
        },
        facts: [
          { k: 'SURFACES', v: '1' },
          { k: 'PROJECTION', v: 'EQUIRECT 360°' },
          { k: 'DIAMETER', v: '13 m' },
        ],
      },
      walls: {
        tab: { ko: '3면 벽 맵핑', en: '3-WALL ROOM' },
        name: { ko: 'Three-Wall Room', en: 'Three-Wall Room' },
        desc: {
          ko: '정면과 좌·우 벽이 이어지는 몰입형 룸. 펼친 와이드 콘텐츠가 세 벽을 따라 끊김 없이 이어집니다.',
          en: 'An immersive room of front and side walls. One unfolded wide canvas runs seamlessly across all three.',
        },
        facts: [
          { k: 'SURFACES', v: '3' },
          { k: 'LAYOUT', v: 'L + F + R' },
          { k: 'UNFOLDED', v: '30 × 4.5 m' },
        ],
      },
    },
  },

  // ── 프로젝트 상세 섹션 머리 (번호는 자동) [내용수정] ────────────────────
  projectSections: {
    video: { en: 'VIDEO', ko: '영상' },
    mapping: { en: 'MAPPING', ko: '맵핑 예시' },
    notes: { en: 'NOTES', ko: '작업 노트' },
    process: { en: 'PROCESS', ko: '작업 흐름' },
  },

  // ── 페이지 하단 푸터 문구 [내용수정] (연도는 자동 계산) ──────────────
  footer: {
    // 작업 분류 한 줄 — 푸터('SELECTED WORKS — ' 뒤)와 Projects 페이지 제목 옆에 같이 쓰임
    categories: { ko: '외주 · 수상 · 졸업전시 · 자동화', en: 'CLIENT · AWARD · GRADUATION · AUTOMATION' },
  },
}
