// 작업 목록 — 에디토리얼 인덱스 형식 (큰 번호 · 텍스트 단 · 엇갈려 놓인 이미지 + FIG 캡션)
//  Projects 페이지에서 사용. 내용은 src/data/projects.js
//  [인터랙션]
//   · 줄에 마우스를 올리면: 큰 번호가 사선 해칭으로 바뀌며 밀려나고,
//     이미지가 마우스 위치에 따라 입체적으로 기울며 컬러로 바뀜
//   · 커서 옆에 'VIEW P.0x →' 이름표가 따라다님 (홈과 같은 스타일)
//   · 스크롤해서 줄이 화면에 들어오면 이미지가 위에서 아래로 열리듯 나타남
//  [레이아웃조정] src/components/WorkIndex.css (.wi-*)
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { asset } from '../utils/asset'
import { Cross, Fig } from './Marks'
import './WorkIndex.css'

const TILT = 7   // [움직임 세기] 이미지 최대 기울기(도)

function Thumb({ src, alt }) {
  const [err, setErr] = useState(false)
  if (!src || err) return <div className="wi-fig__empty sys-label">NO_SIGNAL</div>
  return <img src={asset(src)} alt={alt} loading="lazy" onError={() => setErr(true)} />
}

export default function WorkIndex({ projects }) {
  const { lang } = useLanguage()
  const listRef = useRef(null)
  const tagRef = useRef(null)

  // 스크롤 등장
  useEffect(() => {
    const rows = listRef.current?.querySelectorAll('.wi-row') || []
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.15 })
    rows.forEach((r) => io.observe(r))
    return () => io.disconnect()
  }, [])

  // 커서 이름표 + 이미지 기울기 (리렌더 없이 직접 갱신)
  const onMove = (e, p) => {
    if (e.pointerType === 'touch') return
    const tag = tagRef.current
    if (tag) {
      tag.textContent = `${strings.project.view[lang]} P.${p.index} →`
      tag.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 14}px)`
      tag.classList.add('is-on')
    }
    const fig = e.currentTarget.querySelector('.wi-fig__frame')
    if (fig) {
      const r = fig.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      fig.style.setProperty('--rx', `${(-ny * TILT).toFixed(2)}deg`)
      fig.style.setProperty('--ry', `${(nx * TILT).toFixed(2)}deg`)
    }
  }
  const onLeave = (e) => {
    tagRef.current?.classList.remove('is-on')
    const fig = e.currentTarget.querySelector('.wi-fig__frame')
    if (fig) { fig.style.setProperty('--rx', '0deg'); fig.style.setProperty('--ry', '0deg') }
  }

  return (
    <>
      <span className="wi-tag" ref={tagRef} aria-hidden="true" />
      <ol className="wi" ref={listRef}>
        {projects.map((p, i) => (
          <li key={p.id} className={`wi-row ${i % 2 ? 'wi-row--flip' : ''}`}>
            <Link
              to={`/projects/${p.slug}`}
              className="wi-link grid12"
              onPointerMove={(e) => onMove(e, p)}
              onPointerLeave={onLeave}
            >
              <Cross pos="tl" />
              <Cross pos="tr" />

              <span className="wi-num" data-n={p.index}>{p.index}</span>

              <div className="wi-text">
                <span className="sys-label wi-cat">{p.categoryLabel[lang]}</span>
                <h3 className="wi-title">{p.title[lang]}</h3>
                <p className="wi-sub">{p.subtitle[lang]}</p>
                <p className="sys-label wi-tools">{p.tools.join(' / ')}</p>
                <span className="sys-label wi-more">{strings.project.view[lang]} <span aria-hidden="true">→</span></span>
              </div>

              <figure className="wi-fig">
                <div className="wi-fig__frame">
                  <Thumb src={p.cover} alt={p.title[lang]} />
                </div>
                <figcaption><Fig n={p.index}>{p.title[lang]}</Fig></figcaption>
              </figure>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}
