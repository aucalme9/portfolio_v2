import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import PageTitle from '../components/PageTitle'
import { Cross, Fig } from '../components/Marks'
import { asset } from '../utils/asset'
import { useRef, useState } from 'react'
import { useReveal, useCursorTag, Letters } from '../components/Interact'
import './Contact.css'

// Contact — 큰 제목 + 큰 이메일 + 링크 목록
//  [내용수정] strings.js → contact.body / contact.email / contact.links
//  [레이아웃조정] src/pages/Contact.css (.ct-*)
//  [인터랙션] Projects 페이지와 같은 언어 (src/components/Interact.*)
//   · 큰 제목 글자가 마우스를 따라 스프링으로 움직임
//   · 스크롤하면 섹션과 링크 줄이 순서대로 떠오름
//   · 이메일: 올리면 글자가 물결처럼 튀고 밑줄이 차오름 / COPY 버튼으로 주소 복사
//   · 링크 줄: 올리면 왼쪽부터 보라색 띠가 차오르고 이름이 밀려남, 커서 옆에 이름표
export default function Contact() {
  const { lang } = useLanguage()
  const c = strings.contact
  const root = useRef(null)
  useReveal(root)
  const [tag, bind] = useCursorTag()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(c.email); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch { /* 복사 불가 환경 */ }
  }

  return (
    <div className="ct" ref={root}>
      {tag}
      <div className="container">
        <PageTitle word="contact" live label={strings.profile.name} note={[c.label[lang], 'MAIL / DOCUMENTS / ELSEWHERE']} />

        <section className="ct-main grid12" data-reveal>
          <Cross pos="tl" />
          <p className="ct-body rv">{c.body[lang]}</p>
          <div className="ct-mail rv" style={{ '--d': 1 }}>
            <Fig n="01">MAIL</Fig>
            {/* 이메일 주소는 화면 표시 + mailto 링크에 함께 사용 */}
            <a className="ct-mail__addr wave" href={`mailto:${c.email}`} aria-label={c.email} {...bind('WRITE →')}><Letters text={c.email} /></a>
            <button type="button" className="sys-label ct-copy" onClick={copy}>{copied ? 'COPIED ✓' : 'COPY'}</button>
          </div>
        </section>

        {/* PDF 문서 — 새 탭에서 열기 (strings.js → contact.docs) */}
        <section className="ct-links grid12" data-reveal>
          <Cross pos="tl" />
          <h2 className="sys-label ct-links__label rv"><Fig n="02">{c.docsLabel[lang]}</Fig></h2>
          <ul className="ct-links__list ct-docs">
            {c.docs.map((d, i) => (
              <li key={d.href} className="rv" style={{ '--d': i + 1 }}>
                <a className="ct-link ct-doc" href={asset(d.href)} target="_blank" rel="noopener noreferrer" {...bind('PDF ↓')}>
                  <span className="ct-link__name">{d.label}</span>
                  <span className="ct-link__handle">{d.desc[lang]}</span>
                  <span className="sys-label ct-link__href">{d.href.split('/').pop()}</span>
                  <span className="ct-link__arrow ct-doc__arrow" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="ct-links grid12" data-reveal>
          <Cross pos="tl" />
          <h2 className="sys-label ct-links__label rv"><Fig n="03">{c.linksLabel[lang]}</Fig></h2>
          <ul className="ct-links__list">
            {c.links.map((l, i) => (
              <li key={l.href} className="rv" style={{ '--d': i + 1 }}>
                <a className="ct-link" href={l.href} target="_blank" rel="noopener noreferrer" {...bind(`${l.label} ↗`)}>
                  <span className="ct-link__name">{l.label}</span>
                  <span className="ct-link__handle">{l.handle}</span>
                  <span className="sys-label ct-link__href">{l.href.replace(/^https?:\/\//, '')}</span>
                  <span className="ct-link__arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
