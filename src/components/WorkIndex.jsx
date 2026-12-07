// 작업 목록 — 에디토리얼 인덱스 형식 (큰 번호 · 텍스트 단 · 엇갈려 놓인 이미지 + FIG 캡션)
//  홈과 Projects 페이지에서 같이 사용. 내용은 src/data/projects.js
//  [레이아웃조정] src/components/WorkIndex.css (.wi-*)
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { asset } from '../utils/asset'
import { Cross, Fig } from './Marks'
import './WorkIndex.css'

function Thumb({ src, alt }) {
  const [err, setErr] = useState(false)
  if (!src || err) return <div className="wi-fig__empty sys-label">NO_SIGNAL</div>
  return <img src={asset(src)} alt={alt} loading="lazy" onError={() => setErr(true)} />
}

export default function WorkIndex({ projects }) {
  const { lang } = useLanguage()

  return (
    <ol className="wi">
      {projects.map((p, i) => (
        <li key={p.id} className={`wi-row ${i % 2 ? 'wi-row--flip' : ''}`}>
          <Link to={`/projects/${p.slug}`} className="wi-link grid12">
            <Cross pos="tl" />
            <Cross pos="tr" />

            <span className="wi-num">{p.index}</span>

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
  )
}
