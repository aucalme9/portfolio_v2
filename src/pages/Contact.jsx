import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import PageTitle from '../components/PageTitle'
import { Cross, Fig } from '../components/Marks'
import { asset } from '../utils/asset'
import './Contact.css'

// Contact — 큰 제목 + 큰 이메일 + 링크 목록
//  [내용수정] strings.js → contact.body / contact.email / contact.links
//  [레이아웃조정] src/pages/Contact.css (.ct-*)
export default function Contact() {
  const { lang } = useLanguage()
  const c = strings.contact

  return (
    <div className="ct">
      <div className="container">
        <PageTitle word="contact" label={strings.profile.name} note={[c.label[lang], 'MAIL / DOCUMENTS / ELSEWHERE']} />

        <section className="ct-main grid12">
          <Cross pos="tl" />
          <p className="ct-body">{c.body[lang]}</p>
          <div className="ct-mail">
            <Fig n="01">MAIL</Fig>
            {/* 이메일 주소는 화면 표시 + mailto 링크에 함께 사용 */}
            <a className="ct-mail__addr" href={`mailto:${c.email}`}>{c.email}</a>
          </div>
        </section>

        {/* PDF 문서 — 새 탭에서 열기 (strings.js → contact.docs) */}
        <section className="ct-links grid12">
          <Cross pos="tl" />
          <h2 className="sys-label ct-links__label"><Fig n="02">{c.docsLabel[lang]}</Fig></h2>
          <ul className="ct-links__list ct-docs">
            {c.docs.map((d) => (
              <li key={d.href}>
                <a className="ct-link ct-doc" href={asset(d.href)} target="_blank" rel="noopener noreferrer">
                  <span className="ct-link__name">{d.label}</span>
                  <span className="ct-link__handle">{d.desc[lang]}</span>
                  <span className="sys-label ct-link__href">PDF — {d.href.split('/').pop()}</span>
                  <span className="ct-link__arrow ct-doc__arrow" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="ct-links grid12">
          <Cross pos="tl" />
          <h2 className="sys-label ct-links__label"><Fig n="03">{c.linksLabel[lang]}</Fig></h2>
          <ul className="ct-links__list">
            {c.links.map((l) => (
              <li key={l.href}>
                <a className="ct-link" href={l.href} target="_blank" rel="noopener noreferrer">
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
