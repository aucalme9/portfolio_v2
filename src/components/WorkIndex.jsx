// 작업 목록 — 에디토리얼 인덱스 형식 (큰 번호 · 텍스트 단 · 엇갈려 놓인 이미지 + FIG 캡션)
//  Projects 페이지에서 사용. 내용은 src/data/projects.js
//  [인터랙션]
//   · 줄에 마우스를 올리면: 큰 번호가 사선 해칭으로 바뀌며 밀려나고,
//     이미지가 마우스 위치에 따라 입체적으로 기울며 컬러로 바뀜
//   · 커서 옆에 'VIEW P.0x →' 이름표가 따라다님 (Interact.jsx 의 useCursorTag)
//   · 스크롤해서 줄이 화면에 들어오면 이미지가 위에서 아래로 열리듯 나타남
//  [레이아웃조정] src/components/WorkIndex.css (.wi-*)
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { asset } from '../utils/asset'
import { Cross, Fig } from './Marks'
import { useReveal, useCursorTag } from './Interact'
import './WorkIndex.css'

const TILT = 7   // [움직임 세기] 이미지 최대 기울기(도)
const REVEAL = { threshold: 0.15 }

function Thumb({ src, alt }) {
  const [err, setErr] = useState(false)
  if (!src || err) return <div className="wi-fig__empty sys-label">NO_SIGNAL</div>
  return <img src={asset(src)} alt={alt} loading="lazy" onError={() => setErr(true)} />
}

export default function WorkIndex({ projects }) {
  const { lang } = useLanguage()
  const listRef = useRef(null)
  const [tag, bindTag] = useCursorTag()

  // 스크롤 등장 (Interact.jsx 의 useReveal 을 줄 단위로)
  useReveal(listRef, '.wi-row', REVEAL)

  // 이미지 기울기 (리렌더 없이 직접 갱신) — 커서 이름표는 useCursorTag
  const tilt = (e, rx, ry) => {
    const fig = e.currentTarget.querySelector('.wi-fig__frame')
    if (!fig) return
    if (rx === undefined) {
      const r = fig.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      rx = `${(-ny * TILT).toFixed(2)}deg`
      ry = `${(nx * TILT).toFixed(2)}deg`
    }
    fig.style.setProperty('--rx', rx)
    fig.style.setProperty('--ry', ry)
  }

  // 줄 하나의 포인터 핸들러 = 커서 이름표 + 이미지 기울기
  const rowHandlers = (p) => {
    const t = bindTag(`${strings.project.view[lang]} P.${p.index} →`)
    return {
      onPointerMove: (e) => { t.onPointerMove(e); if (e.pointerType !== 'touch') tilt(e) },
      onPointerLeave: (e) => { t.onPointerLeave(e); tilt(e, '0deg', '0deg') },
    }
  }

  return (
    <>
      {tag}
      <ol className="wi" ref={listRef}>
        {projects.map((p, i) => (
          <li key={p.slug} className={`wi-row ${i % 2 ? 'wi-row--flip' : ''}`}>
            <Link to={`/projects/${p.slug}`} className="wi-link grid12 hatch-host" {...rowHandlers(p)}>
              <Cross pos="tl" />
              <Cross pos="tr" />

              <span className="wi-num hatch-num" data-n={p.index}>{p.index}</span>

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
