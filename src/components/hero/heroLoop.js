// ═══════════════════════════════════════════════════════════════════════════
//  홈 포스터 공용 애니메이션 루프 — 마우스 상태 + 시간을 한 곳에서 관리
//  Hero 와 계기판 위젯(HudWidgets.jsx)이 subscribe 로 매 프레임 같은 값을 받아 그림.
//  · 화면 밖(스크롤로 지나감)·탭 숨김일 때는 자동으로 멈춤
//  · '동작 줄이기' 설정이면 시간은 흐르지 않고 마우스 반응만 남음
//  (수정할 필요 없음 — 움직임 세기는 각 위젯 파일에서 조절)
// ═══════════════════════════════════════════════════════════════════════════

export const reduced =
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// 매 프레임 갱신되는 공유 상태
export const hero = {
  t: 0,             // 경과 시간(초)
  cx: 0, cy: 0,     // 마우스 화면 좌표 (clientX / clientY)
  x: 0, y: 0,       // 포스터 기준 좌표(px)
  w: 1, h: 1,       // 포스터 크기
  active: false,    // 마우스가 포스터 위에 있는지
  speed: 0,         // 마우스 속도 (0~1, 멈추면 서서히 0)
  start: Date.now(),
}

const subs = new Set()
let raf = 0
let visible = true
let last = 0

function frame(now) {
  raf = 0
  const dt = Math.min(0.064, (now - last) / 1000)
  last = now
  if (!reduced) hero.t += dt
  hero.speed *= Math.pow(0.05, dt)            // 1초에 약 95% 감쇠
  subs.forEach((fn) => fn(hero, dt))
  if (subs.size && visible && !document.hidden) raf = requestAnimationFrame(frame)
}

function run() {
  if (!raf && visible && !document.hidden && subs.size) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
}

export function subscribe(fn) {
  subs.add(fn)
  run()
  return () => subs.delete(fn)
}

export function setVisible(v) {
  visible = v
  run()
}

export function pointer(clientX, clientY, rect) {
  const x = clientX - rect.left
  const y = clientY - rect.top
  if (hero.active) hero.speed = Math.min(1, hero.speed + Math.hypot(x - hero.x, y - hero.y) / 260)
  Object.assign(hero, { cx: clientX, cy: clientY, x, y, w: rect.width, h: rect.height, active: true })
  run()
}

export function leave() {
  hero.active = false
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', run)
}
