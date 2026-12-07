// ═══════════════════════════════════════════════════════════════════════════
//  홈 포스터 — 'works' 대형 글자 + 계기판 위젯 + 하단 3단 정보 + 흐르는 띠
//
//  [구성]
//   · 글자 칸: 칸 안쪽은 꽉 찬 글자, 칸 밖으로 나간 부분은 사선 해칭으로 이어짐
//   · 글자는 마우스를 따라, 마우스가 없으면 천천히 스스로 떠돎
//   · 숨은 프로젝트: o · k · s 칸 = 프로젝트 01 · 02 · 03 (올리면 이미지가 비치고, 클릭하면 이동)
//   · 계기판(다이얼 · 레벨 · 노드 · 신호 · 상태)은 components/hero/HudWidgets.jsx
//   · 도면 커서: 점선 기준선 + 좌표 / 프로젝트 이름
//  [내용수정] 문장 = strings.js → hero.* , 이름 = profile.name , 숨은 프로젝트 = 아래 PEEK
//  [레이아웃조정] src/components/Hero.css (.ph-*)
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import { asset } from '../utils/asset'
import { Measure, Cross } from './Marks'
import { subscribe, pointer, leave, setVisible } from './hero/heroLoop'
import { Dial, Meter, Matrix, Burst, Status, Ticker } from './hero/HudWidgets'
import './Hero.css'

// [내용수정] 어느 글자 칸에 몇 번째 프로젝트를 숨길지 (projects.js 배열 순서, 0부터)
const PEEK = { o: 0, k: 1, s: 2 }

// [움직임 세기] 글자별 반응 거리(px) — dx: 좌우, dy: 상하. 0 이면 고정
const DEPTH = {
  w: { dx: 22, dy: 18 },
  o: { dx: -30, dy: 14 },
  r: { dx: 16, dy: -22 },
  k: { dx: -22, dy: 24 },
  s: { dx: 28, dy: 16 },
}

// 글자 칸 — 해칭 글자(칸 밖까지) + 칸 안에서만 보이는 꽉 찬 글자 (+ 숨은 프로젝트)
function Cell({ ch, className, children, lang }) {
  const p = PEEK[ch] != null ? projects[PEEK[ch]] : null
  const style = { '--dx': DEPTH[ch].dx, '--dy': DEPTH[ch].dy }
  const [imgOk, setImgOk] = useState(true)
  const inner = (
    <>
      <span className="ph-glyph ph-glyph--hatch" aria-hidden="true">{ch}</span>
      <span className="ph-clip">
        {p && (p.cover && imgOk
          ? <img className="ph-peek" src={asset(p.cover)} alt="" onError={() => setImgOk(false)} />
          : <span className="ph-peek ph-peek--empty" />)}
        <span className="ph-glyph ph-glyph--solid">{ch}</span>
      </span>
      {p && <span className="sys-label ph-peek__tag">P.{p.index}</span>}
      {children}
    </>
  )
  if (!p) return <div className={`ph-cell ${className}`} style={style}>{inner}</div>
  return (
    <Link
      to={`/projects/${p.slug}`}
      className={`ph-cell ph-cell--peek ${className}`}
      style={style}
      data-peek={`P.${p.index} ${p.title[lang]}`}
      aria-label={`P.${p.index} ${p.title[lang]}`}
    >
      {inner}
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

  useEffect(() => {
    const hero = heroRef.current
    const ph = phRef.current
    const cursor = cursorRef.current
    const read = readRef.current
    if (!hero || !ph || !cursor || !read) return

    // 화면에 보일 때만 루프 실행
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(hero)

    let peekLabel = ''
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer(e.clientX, e.clientY, hero.getBoundingClientRect())
      const peek = e.target.closest?.('[data-peek]')
      peekLabel = peek ? peek.dataset.peek : ''
      cursor.classList.add('is-on')
      cursor.classList.toggle('is-peek', !!peek)
    }
    const onLeave = () => {
      leave()
      cursor.classList.remove('is-on', 'is-peek')
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    // 매 프레임: 커서 선 위치 + 글자 이동(마우스 / 자율 떠돎)
    const cur = { x: 0, y: 0, nx: 0, ny: 0 }
    let first = true
    const unsub = subscribe((h) => {
      if (h.active) {
        if (first) { cur.x = h.x; cur.y = h.y; first = false }
        cur.x += (h.x - cur.x) * 0.25
        cur.y += (h.y - cur.y) * 0.25
        cursor.style.setProperty('--cx', `${cur.x.toFixed(1)}px`)
        cursor.style.setProperty('--cy', `${cur.y.toFixed(1)}px`)
        const p4 = (v) => String(Math.max(0, Math.round(v))).padStart(4, '0')
        read.textContent = peekLabel ? `→ ${peekLabel}` : `X ${p4(h.x)} / Y ${p4(h.y)}`
      } else {
        first = true
      }
      const tx = h.active ? (h.x / h.w) * 2 - 1 : 0.7 * Math.sin(h.t * 0.33)
      const ty = h.active ? (h.y / h.h) * 2 - 1 : 0.6 * Math.cos(h.t * 0.27)
      cur.nx += (tx - cur.nx) * 0.06
      cur.ny += (ty - cur.ny) * 0.06
      ph.style.setProperty('--px', cur.nx.toFixed(4))
      ph.style.setProperty('--py', cur.ny.toFixed(4))
    })

    return () => {
      unsub()
      io.disconnect()
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      setVisible(false)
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
          {/* 1행: w · [다이얼] · o */}
          <Cell ch="w" className="ph-w ph-crop-b" lang={lang}>
            <Measure label="A" dir="v" className="ph-m-right" />
          </Cell>
          <div className="ph-slot ph-dial"><Dial /></div>
          <Cell ch="o" className="ph-o ph-crop-r" lang={lang}>
            <Measure label="B" dir="v" className="ph-m-out-left ph-m-short" />
          </Cell>

          {/* 문장 1 */}
          <p className="ph-line ph-line1">
            <Measure label="C" dir="v" className="ph-m-left" />
            <span className="ph-line__t">{line1}</span>
          </p>

          {/* 2행: r · [레벨] · k · [상태] */}
          <Cell ch="r" className="ph-r ph-crop-b" lang={lang} />
          <div className="ph-slot ph-meter"><Meter /></div>
          <Cell ch="k" className="ph-k ph-crop-b" lang={lang}>
            <span className="tri ph-tri" />
          </Cell>
          <div className="ph-slot ph-status"><Status /></div>

          {/* 문장 2 */}
          <p className="ph-line ph-line2"><span className="ph-line__t">{line2}</span></p>

          {/* 3행: s · [노드] · [신호] */}
          <Cell ch="s" className="ph-s ph-crop-b" lang={lang}>
            <Measure label="A" dir="v" className="ph-m-right" />
          </Cell>
          <div className="ph-slot ph-matrix"><Matrix /></div>
          <div className="ph-slot ph-burst"><Burst /></div>
        </div>

        {/* 하단 3단 정보 — 굵은 가로선 아래 이름 / 소개 / 안내 */}
        <div className="ph-foot grid12">
          <Cross pos="tl" />
          <div className="ph-foot__name">
            <span className="tri" />
            <strong>{strings.profile.name}</strong>
            <span className="sys-label">{strings.hero.eyebrow[lang]}</span>
          </div>
          <p className="ph-foot__desc">{strings.hero.description[lang]}</p>
          <div className="ph-foot__index sys-label">
            <span className="ph-foot__hint">{lang === 'ko' ? '숨은 작업 — o · k · s 칸' : 'HIDDEN WORKS — CELLS o · k · s'}</span>
            <Link to="/projects" className="ph-foot__link">INDEX 01 — {last} <span aria-hidden="true">→</span></Link>
          </div>
        </div>

        {/* 흐르는 띠 — 프로젝트 이름 (마우스 올리면 멈춤) */}
        <Ticker projects={projects} lang={lang} />
      </div>
    </section>
  )
}
