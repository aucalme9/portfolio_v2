import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import PageTitle from '../components/PageTitle'
import { Cross } from '../components/Marks'
import './About.css'

// About — 큰 제목 + 번호 붙은 섹션들 (왼쪽 여백에 번호·라벨, 오른쪽 좁은 단에 내용)
//  섹션: PROFILE / BACKGROUND / APPROACH / SKILLS / (CURRENTLY LEARNING — 항목 있을 때만) / WORKFLOW
//  [내용수정] 전부 src/i18n/strings.js → about.* / evolution.exploring / contact.links
//  [레이아웃조정] src/pages/About.css (.ab-*)

// 본문 표기 → 화면: '\n' 은 줄바꿈, **강조** 는 진한 글자 (strings.js 의 about.body / background / approach)
function RichText({ text }) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="ab-line">
      {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={j} className="ab-em">{part.slice(2, -2)}</strong>
          : part,
      )}
    </span>
  ))
}

// 섹션 한 줄 = 왼쪽(번호·라벨) + 오른쪽(내용)
function Sec({ n, label, wide, children }) {
  return (
    <section className="ab-sec grid12">
      <Cross pos="tl" />
      <h2 className="ab-sec__head">
        <span className="ab-sec__n">{n}</span>
        <span className="sys-label ab-sec__label">{label}</span>
      </h2>
      <div className={`ab-sec__body ${wide ? 'ab-sec__body--wide' : ''}`}>{children}</div>
    </section>
  )
}

export default function About() {
  const { lang } = useLanguage()
  const t = strings.about
  const learning = strings.evolution.exploring
  let n = 0
  const num = () => String(++n).padStart(2, '0')

  return (
    <div className="ab">
      <div className="container">
        <PageTitle word="about" label={strings.profile.name} note={[strings.hero.eyebrow[lang], 'PROFILE — WORKFLOW']} />

        <Sec n={num()} label={t.profileLabel[lang]}>
          <p className="ab-text ab-text--lead"><RichText text={t.body[lang]} /></p>
          {/* SNS 링크 — 항목·주소는 strings.js → contact.links (Contact 페이지와 같은 목록) */}
          <ul className="ab-links sys-label">
            {strings.contact.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <span className="ab-links__handle">{l.handle}</span> ↗
                </a>
              </li>
            ))}
          </ul>
        </Sec>

        <Sec n={num()} label={t.backgroundLabel[lang]}>
          <p className="ab-text"><RichText text={t.background[lang]} /></p>
        </Sec>

        <Sec n={num()} label={t.approachLabel[lang]}>
          <p className="ab-text"><RichText text={t.approach[lang]} /></p>
        </Sec>

        <Sec n={num()} label={t.skillsLabel[lang]} wide>
          <div className="ab-skills">
            {t.skillGroups.map((g) => (
              <div key={g.label.en} className="ab-skills__group">
                <h3 className="sys-label ab-skills__label">{g.label[lang]}</h3>
                <ul className="ab-skills__list">
                  {g.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Sec>

        {/* CURRENTLY LEARNING — strings.js 의 evolution.exploring 이 비어 있으면 숨김 */}
        {learning.length > 0 && (
          <Sec n={num()} label={t.currentlyLearningLabel[lang]}>
            <ul className="ab-skills__list">
              {learning.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </Sec>
        )}

        <Sec n={num()} label={t.workflowLabel[lang]} wide>
          <ol className="ab-flow">
            {t.workflow.map((w, i) => (
              <li key={w.step} className="ab-flow__step">
                <span className="sys-label ab-flow__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="sys-label ab-flow__name">{w.step}</span>
                <span className="ab-flow__lead" aria-hidden="true" />
                <span className="ab-flow__desc">{w.desc[lang]}</span>
              </li>
            ))}
          </ol>
        </Sec>
      </div>
    </div>
  )
}
