// ═══════════════════════════════════════════════════════════════════════════
//  홈 포스터 — 타이포그래피만으로 구성: 대형 'works' 글자 + 소개 두 줄 + 하단 이름 정보
//
//  [움직임]
//   · 글자마다 스프링: 마우스를 따라 크게 밀려가고, 늦게 따라오며 튕기듯 멈춤
//   · 빠르게 움직이면 진행 방향으로 기울어짐(skew), 커서 가까운 글자는 커지며 밀려남
//   · 마우스가 없으면 스스로 크게 떠돎
//   · 칸 안쪽은 꽉 찬 글자, 칸 밖으로 나간 부분은 사선 해칭
//   · 글자 칸마다 크기가 다름 (Hero.css 의 --s 글자 배율 / --h 칸 높이 비율)
//   · 소개 문구도 대형 타이포
//  [숨은 링크] o · k · s 칸 = 프로젝트 01 · 02 · 03 / w = About / r = Contact
//     올리면 이미지가 비치고 커서 옆에 프로젝트 이름, 클릭하면 상세로 이동
//  [내용수정] 문장 = strings.js → hero.* , 이름 = profile.name , 숨은 프로젝트 = PEEK
//  [움직임 세기] 아래 DEPTH / MOTION
//  [레이아웃조정] src/components/Hero.css (.ph-*)
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import { asset } from '../utils/asset'
import { subscribe, pointer, leave, setVisible, reduced } from './hero/heroLoop'
import './Hero.css'

// [내용수정] 어느 글자 칸에 몇 번째 프로젝트를 숨길지 (projects.js 배열 순서, 0부터)
const PEEK = { o: 0, k: 1, s: 2 }

// [내용수정] 프로젝트가 없는 칸 → 페이지 연결 (커서 옆 이름표 문구도 여기서)
const PAGES = {
  w: { to: '/about', label: { ko: 'ABOUT — 소개', en: 'ABOUT' } },
  r: { to: '/contact', label: { ko: 'CONTACT — 연락처', en: 'CONTACT' } },
}

// [움직임 세기] 글자별 마우스 추종 거리(px) — dx: 좌우, dy: 상하
const DEPTH = {
  w: { dx: 90, dy: 46 },
  o: { dx: -120, dy: 36 },
  r: { dx: 70, dy: -60 },
  k: { dx: -84, dy: 64 },
  s: { dx: 110, dy: 42 },
}

// [움직임 세기] 공통 값
const MOTION = {
  amount: 0.7,        // ★ 전체 반응 세기 (1 = 100%, 0.7 = 70%) — 거리·기울기·확대·밀림·떠돎에 모두 곱해짐
  stiffness: 0.055,   // 스프링 당기는 힘 (클수록 빠르게 따라감)
  damping: 0.84,      // 감쇠 (작을수록 오래 출렁임)
  skew: 0.9,          // 속도 → 기울기 배율
  maxSkew: 22,        // 최대 기울기(도)
  near: 0.22,         // 커서 가까운 글자 확대량 (0.22 = 22%)
  push: 70,           // 커서 가까운 글자가 밀려나는 거리(px)
  idle: 1,            // 마우스 없을 때 떠도는 크기 (0 = 정지)
}

const LETTERS = ['w', 'o', 'r', 'k', 's']

// 소개 문구 — 대형 타이포 한 줄
function Phrase({ text, className }) {
  return <p className={`ph-line ${className}`}>{text}</p>
}

// 글자 칸 — 해칭 글자(칸 밖까지) + 칸 안에서만 보이는 꽉 찬 글자 (+ 숨은 프로젝트)
function Cell({ ch, className, lang, register }) {
  const p = PEEK[ch] != null ? projects[PEEK[ch]] : null
  const page = PAGES[ch]
  const [imgOk, setImgOk] = useState(true)
  // 이 칸이 연결되는 곳: 프로젝트 / 페이지 / 없음
  const target = p
    ? { to: `/projects/${p.slug}`, label: `P.${p.index} — ${p.title[lang]}`, img: p.cover }
    : page
      ? { to: page.to, label: page.label[lang], img: '' }
      : null
  const inner = (
    <>
      <span className="ph-glyph ph-glyph--hatch" aria-hidden="true" ref={(el) => register(ch, 'hatch', el)}>{ch}</span>
      <span className="ph-clip">
        {target && (target.img && imgOk
          ? <img className="ph-peek" src={asset(target.img)} alt="" onError={() => setImgOk(false)} />
          : <span className="ph-peek ph-peek--empty" />)}
        <span className="ph-glyph ph-glyph--solid" ref={(el) => register(ch, 'solid', el)}>{ch}</span>
      </span>
    </>
  )
  const cellRef = (el) => register(ch, 'cell', el)
  if (!target) return <div className={`ph-cell ${className}`} ref={cellRef}>{inner}</div>
  return (
    <Link
      to={target.to}
      ref={cellRef}
      className={`ph-cell ph-cell--peek ${className}`}
      data-peek={target.label}
      aria-label={target.label}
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
  const tagRef = useRef(null)
  const parts = useRef({})   // { w: { cell, hatch, solid }, ... }
  const register = (ch, kind, el) => {
    parts.current[ch] = parts.current[ch] || {}
    parts.current[ch][kind] = el
  }

  useEffect(() => {
    const hero = heroRef.current
    const tag = tagRef.current
    if (!hero || !tag) return

    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(hero)

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      pointer(e.clientX, e.clientY, hero.getBoundingClientRect())
      const peek = e.target.closest?.('[data-peek]')
      if (peek) {
        tag.textContent = `${peek.dataset.peek} →`
        tag.classList.add('is-on')
      } else {
        tag.classList.remove('is-on')
      }
    }
    const onLeave = () => {
      leave()
      tag.classList.remove('is-on')
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)

    // 글자별 스프링 상태
    const S = {}
    LETTERS.forEach((ch) => { S[ch] = { x: 0, y: 0, vx: 0, vy: 0, s: 1 } })
    const tg = { x: 0, y: 0 }

    const unsub = subscribe((h) => {
      // 커서 이름표 위치
      if (h.active) {
        tg.x += (h.x - tg.x) * 0.3
        tg.y += (h.y - tg.y) * 0.3
        tag.style.transform = `translate(${(tg.x + 18).toFixed(1)}px, ${(tg.y + 14).toFixed(1)}px)`
      }
      // 마우스 위치(-1~1) 또는 자율 떠돎
      const nx = h.active ? (h.x / h.w) * 2 - 1 : MOTION.idle * Math.sin(h.t * 0.42)
      const ny = h.active ? (h.y / h.h) * 2 - 1 : MOTION.idle * 0.8 * Math.cos(h.t * 0.31)

      LETTERS.forEach((ch, i) => {
        const el = parts.current[ch]
        if (!el?.solid || !el?.hatch || !el?.cell) return
        const st = S[ch]
        const d = DEPTH[ch]
        // 글자 크기에 맞춰 움직임 거리 조절 (데스크톱 칸 폭 약 400px 기준 — 모바일은 작게)
        // 글자 크기에 맞춘 거리 배율(데스크톱 약 380px 기준) × 전체 반응 세기
        const k = Math.min(1.3, Math.max(0.3, el.solid.offsetHeight / 380)) * MOTION.amount
        let tx = nx * d.dx * k
        let ty = ny * d.dy * k
        let near = 0
        if (h.active) {
          // 커서와 칸 중심 거리 → 가까울수록 커지고 반대쪽으로 밀려남
          const r = el.cell.getBoundingClientRect()
          const ccx = r.left + r.width / 2
          const ccy = r.top + r.height / 2
          const dx = ccx - h.cx
          const dy = ccy - h.cy
          const dist = Math.hypot(dx, dy) || 1
          const reach = Math.max(r.width, r.height) * 1.1
          near = Math.exp(-(dist * dist) / (reach * reach))
          tx += (dx / dist) * MOTION.push * near * k
          ty += (dy / dist) * MOTION.push * near * k
        } else {
          // 떠돌 때도 글자마다 박자를 다르게
          tx += Math.sin(h.t * 0.9 + i * 1.3) * 14 * MOTION.idle * k
          ty += Math.cos(h.t * 0.7 + i * 1.7) * 10 * MOTION.idle * k
        }
        if (reduced) { st.x = 0; st.y = 0; st.vx = 0; st.vy = 0 }
        else {
          st.vx = (st.vx + (tx - st.x) * MOTION.stiffness) * MOTION.damping
          st.vy = (st.vy + (ty - st.y) * MOTION.stiffness) * MOTION.damping
          st.x += st.vx
          st.y += st.vy
        }
        st.s += (1 + MOTION.near * MOTION.amount * near - st.s) * 0.12
        const maxSkew = MOTION.maxSkew * MOTION.amount
        const skew = Math.max(-maxSkew, Math.min(maxSkew, -st.vx * MOTION.skew * MOTION.amount))
        const tf = `translate(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px) skewX(${skew.toFixed(2)}deg) scale(${st.s.toFixed(3)})`
        el.solid.style.transform = tf
        el.hatch.style.transform = tf
      })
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
      {/* 숨은 프로젝트 위에서만 커서 옆에 나타나는 이름표 */}
      <span className="ph-tag" ref={tagRef} aria-hidden="true" />

      <div className="container">
        <div className="ph">
          <Cell ch="w" className="ph-w" lang={lang} register={register} />
          <Cell ch="o" className="ph-o ph-crop-r" lang={lang} register={register} />
          <Phrase text={line1} className="ph-line1" />
          <Cell ch="r" className="ph-r" lang={lang} register={register} />
          <Cell ch="k" className="ph-k" lang={lang} register={register} />
          <Phrase text={line2} className="ph-line2" />
          <Cell ch="s" className="ph-s" lang={lang} register={register} />
        </div>

        {/* 하단 — 굵은 가로선 아래 이름 / 소개 / 작업 목록 링크 */}
        <div className="ph-foot grid12">
          <div className="ph-foot__name">
            <strong>{strings.profile.name}</strong>
            <span className="sys-label">{strings.hero.eyebrow[lang]}</span>
          </div>
          <p className="ph-foot__desc">{strings.hero.description[lang]}</p>
          <Link to="/projects" className="sys-label ph-foot__link">
            INDEX 01 — {last} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
