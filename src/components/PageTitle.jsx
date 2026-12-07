// 페이지 상단 큰 제목 — 대형 소문자 단어를 아래 점선에 걸쳐 잘라 보여줌 (레퍼런스 포스터 방식)
//  word  : 표시할 단어 (예: 'projects')
//  count : 단어 옆 작은 숫자 (예: '(03)') — 생략 가능
//  note  : 아래 점선 밑 좌/우 작은 설명 [왼쪽, 오른쪽]
//  live  : true 면 글자마다 마우스를 따라 스프링으로 움직임 (Projects 페이지에서 사용)
//  스타일: src/styles/editorial.css → .ptitle
import { useEffect, useRef } from 'react'
import { Measure } from './Marks'

// [움직임 세기] 홈(Hero.jsx MOTION)과 같은 느낌으로 맞춤
const M = { amount: 0.7, dx: 48, dy: 24, stiffness: 0.06, damping: 0.82, skew: 0.9, maxSkew: 16 }

function useLetterSpring(enabled, rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!enabled || !root) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const chars = [...root.querySelectorAll('.ptitle__ch')]
    const st = chars.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }))
    const ptr = { nx: 0, ny: 0, active: false }
    let raf = 0
    let t = 0

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      ptr.nx = (e.clientX / innerWidth) * 2 - 1
      ptr.ny = (e.clientY / innerHeight) * 2 - 1
      ptr.active = true
    }
    const onLeave = () => { ptr.active = false }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    const tick = () => {
      raf = requestAnimationFrame(tick)
      t += 1 / 60
      chars.forEach((el, i) => {
        // 같은 방향으로, 뒤 글자일수록 더 크게 — 글자끼리 겹치지 않고 단어가 늘어나듯 움직임
        const k = M.amount * (0.4 + i * 0.22)
        const tx = (ptr.active ? ptr.nx : 0.6 * Math.sin(t * 0.4)) * M.dx * k
        const ty = (ptr.active ? ptr.ny : 0.6 * Math.cos(t * 0.33 + i * 1.3)) * M.dy * k
        const s = st[i]
        s.vx = (s.vx + (tx - s.x) * M.stiffness) * M.damping
        s.vy = (s.vy + (ty - s.y) * M.stiffness) * M.damping
        s.x += s.vx
        s.y += s.vy
        const max = M.maxSkew * M.amount
        const skew = Math.max(-max, Math.min(max, -s.vx * M.skew * M.amount))
        el.style.transform = `translate(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px) skewX(${skew.toFixed(2)}deg)`
      })
    }
    // 화면에 보일 때만
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    io.observe(root)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, rootRef])
}

export default function PageTitle({ word, count, label, note = [], live = false }) {
  const ref = useRef(null)
  useLetterSpring(live, ref)

  return (
    <header className={`ptitle${live ? ' ptitle--live' : ''}`} ref={ref}>
      <div className="ptitle__row">
        <div className="ptitle__clip">
          <h1 className="ptitle__word" aria-label={word}>
            {live
              ? [...word].map((c, i) => <span key={i} className="ptitle__ch" aria-hidden="true">{c}</span>)
              : word}
          </h1>
        </div>
        <div className="ptitle__aside">
          {count && <span className="ptitle__count">{count}</span>}
          {label && <span className="sys-label">{label}</span>}
        </div>
      </div>
      <Measure label="A" dir="v" />
      {note.length > 0 && (
        <div className="ptitle__note sys-label">
          <span>{note[0]}</span>
          <span>{note[1]}</span>
        </div>
      )}
    </header>
  )
}
