// 홈 포스터 — 'works' 글자를 점선 그리드 칸 안에 잘라 배치한 타이포그래피 구성 + 마우스 인터랙션
//
//  [인터랙션]
//   · 도면 커서: 마우스를 따라 점선 가로·세로 기준선 + 좌표(X / Y) 표시
//   · 글자 칸: 마우스 위치에 따라 글자가 칸 안에서 조금씩 밀려, 잘리는 부분이 바뀜
//   · 숨은 프로젝트: o · k · s 칸에 프로젝트 01 · 02 · 03 이 숨어 있음
//       → 칸에 올리면 대표 이미지가 비치고 커서 옆에 프로젝트 이름, 클릭하면 상세로 이동
//       → 터치 화면(마우스 없음)에서는 이미지가 옅게 항상 보임
//  [내용수정] 문장 = strings.js → hero.* , 이름 = profile.name , 숨은 프로젝트 = 아래 PEEK
//  [레이아웃조정] src/components/Hero.css (.ph-*)
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import { asset } from '../utils/asset'
import { Measure, Cross } from './Marks'
import './Hero.css'

// [내용수정] 어느 글자 칸에 몇 번째 프로젝트를 숨길지 (projects.js 배열 순서, 0부터)
const PEEK = { o: 0, k: 1, s: 2 }

// [움직임 세기] 글자별 마우스 반응 거리(px) — dx: 좌우, dy: 상하. 0 이면 고정
const DEPTH = {
  w: { dx: 18, dy: 16 },
  o: { dx: -26, dy: 12 },
  r: { dx: 14, dy: -18 },
  k: { dx: -18, dy: 20 },
  s: { dx: 24, dy: 14 },
}

// 글자 칸 하나 — 프로젝트가 숨어 있으면 링크, 아니면 그냥 칸
function Cell({ ch, className, children, lang }) {
  const p = PEEK[ch] != null ? projects[PEEK[ch]] : null
  const style = { '--dx': DEPTH[ch].dx, '--dy': DEPTH[ch].dy }
  const [imgOk, setImgOk] = useState(true)

  if (!p) {
    return (
      <div className={`ph-cell ${className}`} style={style}>
        <span className="ph-letter">{ch}</span>
        {children}
      </div>
    )
  }
  return (
    <Link
      to={`/projects/${p.slug}`}
      className={`ph-cell ph-cell--peek ${className}`}
      style={style}
      data-peek={`P.${p.index} ${p.title[lang]}`}
      aria-label={`P.${p.index} ${p.title[lang]}`}
    >
      {p.cover && imgOk
        ? <img className="ph-peek" src={asset(p.cover)} alt="" onError={() => setImgOk(false)} />
        : <span className="ph-peek ph-peek--empty" />}
      <span className="ph-letter">{ch}</span>
      <span className="sys-label ph-peek__tag">P.{p.index}</span>
      {children}
    </Link>
  )
}

export default function Hero({ style }) {
  const { lang } = useLanguage()
  const [line1, line2 = ''] = strings.hero.title[lang].split('\n')
  const last = projects[projects.length - 1]?.index || '01'

  const heroRef = useRef(null)
  const phRef = useRef(null)
  const cursorRef = useRef(null)
  const readRef = useRef(null)

  // 마우스 → 커서 기준선 위치 + 글자 이동량 (리렌더 없이 CSS 변수로 직접 갱신)
  useEffect(() => {
    const hero = heroRef.current
    const ph = phRef.current
    const cursor = cursorRef.current
    const read = readRef.current
    if (!hero || !ph || !cursor || !read) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const target = { x: 0, y: 0, nx: 0, ny: 0 }
    const now = { x: 0, y: 0, nx: 0, ny: 0 }
    let active = false
    let raf = 0

    const tick = () => {
      raf = 0
      const k = reduced ? 1 : 0.2
      now.x += (target.x - now.x) * k
      now.y += (target.y - now.y) * k
      now.nx += (target.nx - now.nx) * (reduced ? 0 : 0.08)
      now.ny += (target.ny - now.ny) * (reduced ? 0 : 0.08)
      cursor.style.setProperty('--cx', `${now.x}px`)
      cursor.style.setProperty('--cy', `${now.y}px`)
      ph.style.setProperty('--px', now.nx.toFixed(4))
      ph.style.setProperty('--py', now.ny.toFixed(4))
      const moving =
        Math.abs(target.x - now.x) > 0.3 || Math.abs(target.y - now.y) > 0.3 ||
        Math.abs(target.nx - now.nx) > 0.001 || Math.abs(target.ny - now.ny) > 0.001
      if (moving) raf = requestAnimationFrame(tick)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const r = hero.getBoundingClientRect()
      target.x = e.clientX - r.left
      target.y = e.clientY - r.top
      target.nx = (target.x / r.width) * 2 - 1
      target.ny = (target.y / r.height) * 2 - 1
      if (!active) {               // 처음 들어올 때는 커서 선을 바로 그 자리에
        active = true
        now.x = target.x
        now.y = target.y
        cursor.classList.add('is-on')
      }
      // 좌표 표시 + 숨은 프로젝트 위면 이름 표시
      const peek = e.target.closest?.('[data-peek]')
      const pad = (v) => String(Math.max(0, Math.round(v))).padStart(4, '0')
      read.textContent = peek ? `→ ${peek.dataset.peek}` : `X ${pad(target.x)} / Y ${pad(target.y)}`
      cursor.classList.toggle('is-peek', !!peek)
      kick()
    }
    const onLeave = () => {
      active = false
      cursor.classList.remove('is-on', 'is-peek')
      target.nx = 0
      target.ny = 0
      kick()
    }

    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" style={style} ref={heroRef}>
      {/* 도면 커서 — 점선 기준선 2개 + 좌표 */}
      <div className="ph-cursor" ref={cursorRef} aria-hidden="true">
        <span className="ph-cursor__v" />
        <span className="ph-cursor__h" />
        <span className="sys-label ph-cursor__read" ref={readRef} />
      </div>

      <div className="container">
        <div className="ph" ref={phRef}>
          {/* 1행: w ··· o */}
          <Cell ch="w" className="ph-w ph-crop-b" lang={lang}>
            <Measure label="A" dir="v" className="ph-m-right" />
          </Cell>
          <Cell ch="o" className="ph-o ph-crop-r" lang={lang}>
            <Measure label="B" dir="v" className="ph-m-out-left ph-m-short" />
          </Cell>

          {/* 문장 1 */}
          <p className="ph-line ph-line1">
            <Measure label="C" dir="v" className="ph-m-left" />
            {line1}
          </p>

          {/* 2행: r ··· k */}
          <Cell ch="r" className="ph-r ph-crop-b" lang={lang} />
          <Measure label="D" dir="h" className="ph-d" />
          <Cell ch="k" className="ph-k ph-crop-b" lang={lang}>
            <span className="tri ph-tri" />
          </Cell>

          {/* 문장 2 */}
          <p className="ph-line ph-line2">{line2}</p>

          {/* 3행: s + 정보 블록 */}
          <Cell ch="s" className="ph-s ph-crop-b" lang={lang}>
            <Measure label="A" dir="v" className="ph-m-right" />
          </Cell>

          <div className="ph-info">
            <Cross pos="tl" />
            <span className="tri" />
            <ul className="sys-label ph-info__list">
              <li>{strings.profile.name}</li>
              <li>{strings.hero.eyebrow[lang]}</li>
              <li>
                {/* 작업 목록으로 가는 작은 링크 (홈에는 목록을 펼치지 않음) */}
                <Link to="/projects" className="ph-info__index">
                  INDEX 01 — {last} <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
            <p className="ph-info__desc">{strings.hero.description[lang]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
