// ═══════════════════════════════════════════════════════════════════════════
//  홈 포스터 계기판 위젯 — 모두 heroLoop 의 마우스·시간 값으로 매 프레임 움직임
//   <Dial />    방향 다이얼: 바늘이 마우스 쪽을 가리킴 (마우스 없으면 천천히 회전)
//   <Meter />   입력 레벨: 마우스 속도에 따라 막대가 출렁임
//   <Matrix />  노드 배열: 마우스 근처 점이 켜짐 (마우스 없으면 빛점이 떠돌아다님)
//   <Burst />   신호 방사선: 회전하며 속도에 따라 길이가 변함
//   <Status />  시스템 상태: 현재 시각 · 접속 시간 · 커서 좌표 · 속도
//   <Ticker />  하단 흐르는 띠: 프로젝트 이름 (마우스 올리면 멈춤, 클릭하면 이동)
//  스타일: hud.css (.hud-*) — 색은 사이트 토큰을 따라 라이트/다크 자동 대응
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { subscribe } from './heroLoop'
import './hud.css'

const pad = (v, n = 4) => String(Math.max(0, Math.round(v))).padStart(n, '0')

// 위젯 공통 틀: 위 라벨 + 내용 + 아래 수치
function Frame({ code, label, readRef, children, className = '' }) {
  return (
    <div className={`hud ${className}`} aria-hidden="true">
      <div className="hud__top sys-label">
        <span>{label}</span>
        <span className="hud__code">{code}</span>
      </div>
      {children}
      <div className="hud__read sys-label" ref={readRef} />
    </div>
  )
}

// ── 방향 다이얼 ────────────────────────────────────────────────────────────
export function Dial() {
  const needle = useRef(null)
  const read = useRef(null)
  const svg = useRef(null)
  useEffect(() => {
    let ang = 0
    return subscribe((h) => {
      const r = svg.current?.getBoundingClientRect()
      if (!r) return
      let target = h.t * 24 // 마우스 없으면 천천히 회전
      if (h.active) target = (Math.atan2(h.cy - (r.top + r.height / 2), h.cx - (r.left + r.width / 2)) * 180) / Math.PI + 90
      let d = ((target - ang + 540) % 360) - 180   // 가장 가까운 방향으로
      ang += d * 0.12
      needle.current?.setAttribute('transform', `rotate(${ang.toFixed(2)} 60 60)`)
      if (read.current) read.current.textContent = `θ ${pad(((ang % 360) + 360) % 360, 3)}° — ${h.active ? 'TRACK' : 'SCAN'}`
    })
  }, [])
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2
    const long = i % 5 === 0
    const r1 = long ? 44 : 48
    return <line key={i} x1={60 + Math.sin(a) * r1} y1={60 - Math.cos(a) * r1} x2={60 + Math.sin(a) * 52} y2={60 - Math.cos(a) * 52} className={long ? 'hud-s2' : 'hud-s1'} />
  })
  return (
    <Frame code="ORI-07" label="ORIENTATION" readRef={read} className="hud--dial">
      <svg ref={svg} viewBox="0 0 120 120" className="hud__svg">
        <circle cx="60" cy="60" r="57" className="hud-s1 hud-dash" />
        {ticks}
        <circle cx="60" cy="60" r="30" className="hud-s1" />
        <circle cx="60" cy="60" r="3" className="hud-fill" />
        <g ref={needle}>
          <line x1="60" y1="60" x2="60" y2="12" className="hud-accent" />
          <path d="M60 8 L64 16 L56 16 Z" className="hud-accent-fill" />
        </g>
        <text x="60" y="64" className="hud-tiny" textAnchor="middle" dy="22">N</text>
      </svg>
    </Frame>
  )
}

// ── 입력 레벨 막대 ────────────────────────────────────────────────────────
export function Meter({ bars = 28 }) {
  const g = useRef(null)
  const read = useRef(null)
  useEffect(() => {
    const rects = () => g.current?.children || []
    let amp = 0.2
    return subscribe((h) => {
      amp += (0.18 + h.speed * 0.82 - amp) * 0.15
      const list = rects()
      for (let i = 0; i < list.length; i++) {
        const n = 0.5 + 0.5 * Math.sin(h.t * (2.1 + (i % 5) * 0.7) + i * 1.7) * Math.cos(h.t * 1.3 + i * 0.45)
        const v = Math.max(0.06, Math.min(1, amp * (0.35 + n * 0.9)))
        const hgt = v * 40
        list[i].setAttribute('y', (44 - hgt).toFixed(1))
        list[i].setAttribute('height', hgt.toFixed(1))
        list[i].setAttribute('class', v > 0.72 ? 'hud-accent-fill' : 'hud-fill')
      }
      if (read.current) read.current.textContent = `LEVEL ${amp.toFixed(2)} / PEAK ${(amp * 1.35).toFixed(2)}`
    })
  }, [])
  const w = 120 / bars
  return (
    <Frame code="IN-A1" label="INPUT LEVEL" readRef={read} className="hud--meter">
      <svg viewBox="0 0 120 48" className="hud__svg" preserveAspectRatio="none">
        <line x1="0" y1="44.5" x2="120" y2="44.5" className="hud-s1" />
        <g ref={g}>
          {Array.from({ length: bars }, (_, i) => <rect key={i} x={i * w + 0.6} width={w - 1.2} y="40" height="4" />)}
        </g>
      </svg>
    </Frame>
  )
}

// ── 노드 배열 (점 매트릭스) ────────────────────────────────────────────────
export function Matrix({ cols = 12, rows = 6 }) {
  const g = useRef(null)
  const svg = useRef(null)
  const read = useRef(null)
  useEffect(() => {
    let px = 0.5, py = 0.5
    return subscribe((h) => {
      const r = svg.current?.getBoundingClientRect()
      if (!r) return
      // 마우스가 있으면 그쪽으로, 없으면 리사주 곡선으로 떠돎
      let tx = 0.5 + 0.42 * Math.cos(h.t * 0.7)
      let ty = 0.5 + 0.42 * Math.sin(h.t * 1.13)
      if (h.active) {
        const mx = (h.cx - r.left) / r.width
        const my = (h.cy - r.top) / r.height
        // 마우스가 배열 근처(가장자리 바깥 40%까지)에 있을 때만 따라감, 멀면 계속 떠돎
        if (mx > -0.4 && mx < 1.4 && my > -0.4 && my < 1.4) { tx = mx; ty = my }
      }
      px += (tx - px) * 0.12
      py += (ty - py) * 0.12
      const dots = g.current?.children || []
      let on = 0
      for (let i = 0; i < dots.length; i++) {
        const cx = (i % cols + 0.5) / cols
        const cy = (Math.floor(i / cols) + 0.5) / rows
        const d2 = ((cx - px) * 1.6) ** 2 + (cy - py) ** 2
        const v = Math.exp(-d2 / 0.03)
        dots[i].setAttribute('class', v > 0.6 ? 'hud-accent-fill' : v > 0.25 ? 'hud-fill' : 'hud-dim')
        if (v > 0.25) on++
      }
      if (read.current) read.current.textContent = `ACTIVE ${pad(on, 2)} / ${cols * rows} — ${pad(px * 100, 3)}·${pad(py * 100, 3)}`
    })
  }, [cols, rows])
  return (
    <Frame code={`MX-${cols}${rows}`} label="NODE ARRAY" readRef={read} className="hud--matrix">
      <svg ref={svg} viewBox={`0 0 ${cols * 10} ${rows * 10}`} className="hud__svg">
        <g ref={g}>
          {Array.from({ length: cols * rows }, (_, i) => (
            <circle key={i} cx={(i % cols) * 10 + 5} cy={Math.floor(i / cols) * 10 + 5} r="2.1" className="hud-dim" />
          ))}
        </g>
      </svg>
    </Frame>
  )
}

// ── 신호 방사선 ────────────────────────────────────────────────────────────
export function Burst({ spokes = 28 }) {
  const g = useRef(null)
  const read = useRef(null)
  useEffect(() => {
    let rot = 0
    return subscribe((h, dt) => {
      rot += dt * (10 + h.speed * 120)
      const lines = g.current?.children || []
      for (let i = 0; i < lines.length; i++) {
        const a = (i / lines.length) * Math.PI * 2 + (rot * Math.PI) / 180
        const len = 16 + (18 + h.speed * 22) * (0.5 + 0.5 * Math.sin(h.t * 2.4 + i * 0.9))
        lines[i].setAttribute('x2', (50 + Math.cos(a) * len).toFixed(1))
        lines[i].setAttribute('y2', (50 + Math.sin(a) * len).toFixed(1))
        lines[i].setAttribute('x1', (50 + Math.cos(a) * 9).toFixed(1))
        lines[i].setAttribute('y1', (50 + Math.sin(a) * 9).toFixed(1))
      }
      if (read.current) read.current.textContent = `FREQ ${(1.2 + h.speed * 4).toFixed(2)} kHz`
    })
  }, [])
  return (
    <Frame code="SIG-03" label="SIGNAL" readRef={read} className="hud--burst">
      <svg viewBox="0 0 100 100" className="hud__svg">
        <circle cx="50" cy="50" r="5" className="hud-accent-fill" />
        <circle cx="50" cy="50" r="46" className="hud-s1 hud-dash" />
        <g ref={g}>
          {Array.from({ length: spokes }, (_, i) => <line key={i} x1="50" y1="50" x2="50" y2="20" className={i % 7 === 0 ? 'hud-accent' : 'hud-s2'} />)}
        </g>
      </svg>
    </Frame>
  )
}

// ── 시스템 상태 (시각 · 접속 시간 · 커서 · 속도) ───────────────────────────
export function Status() {
  const clock = useRef(null)
  const session = useRef(null)
  const cursor = useRef(null)
  const vel = useRef(null)
  useEffect(() => {
    let lastSec = -1
    return subscribe((h) => {
      const now = new Date()
      const s = now.getSeconds()
      if (s !== lastSec) {
        lastSec = s
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')
        const ss = String(s).padStart(2, '0')
        if (clock.current) clock.current.textContent = `${hh}:${mm}:${ss}`
        const el = Math.floor((Date.now() - h.start) / 1000)
        if (session.current) session.current.textContent = `${pad(Math.floor(el / 3600), 2)}:${pad(Math.floor(el / 60) % 60, 2)}:${pad(el % 60, 2)}`
      }
      if (cursor.current) cursor.current.textContent = h.active ? `${pad(h.x)}·${pad(h.y)}` : '----·----'
      if (vel.current) vel.current.textContent = h.speed.toFixed(2)
    })
  }, [])
  return (
    <dl className="hud-status sys-label" aria-hidden="true">
      <div><dt>SYS</dt><dd><span className="hud-blink" /> ONLINE</dd></div>
      <div><dt>LOCAL</dt><dd ref={clock}>--:--:--</dd></div>
      <div><dt>SESSION</dt><dd ref={session}>00:00:00</dd></div>
      <div><dt>CURSOR</dt><dd ref={cursor}>----·----</dd></div>
      <div><dt>VELOCITY</dt><dd ref={vel}>0.00</dd></div>
    </dl>
  )
}

// ── 하단 흐르는 띠 (프로젝트 이름) ─────────────────────────────────────────
export function Ticker({ projects, lang }) {
  const items = projects.flatMap((p) => [
    <Link key={p.id} to={`/projects/${p.slug}`} className="hud-ticker__item">
      <span className="hud-ticker__n">P.{p.index}</span> {p.title[lang]} <span aria-hidden="true">↗</span>
    </Link>,
    <span key={`${p.id}-s`} className="hud-ticker__sep" aria-hidden="true">✳</span>,
  ])
  return (
    <div className="hud-ticker sys-label">
      <div className="hud-ticker__track">
        <div className="hud-ticker__run">{items}</div>
        <div className="hud-ticker__run" aria-hidden="true">{items}</div>
      </div>
    </div>
  )
}
