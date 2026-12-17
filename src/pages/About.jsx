import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import PageTitle from '../components/PageTitle'
import { Cross } from '../components/Marks'
import { useRef } from 'react'
import { useReveal, useCursorTag } from '../components/Interact'
import { pad2 } from '../utils/format'
import { asset } from '../utils/asset'
import './About.css'

// About — 큰 제목 + 번호 붙은 섹션들 (왼쪽 여백에 번호·라벨, 오른쪽 좁은 단에 내용)
//  섹션: PROFILE / BACKGROUND / APPROACH / SKILLS / (CURRENTLY LEARNING — 항목 있을 때만) / WORKFLOW
//  [내용수정] 전부 src/i18n/strings.js → about.* / evolution.exploring / contact.links
//  [레이아웃조정] src/pages/About.css (.ab-*)
//  [인터랙션] Projects 페이지와 같은 언어 (src/components/Interact.*)
//   · 큰 제목 글자가 마우스를 따라 스프링으로 움직임
//   · 스크롤하면 섹션이 아래에서 떠오르고, 소개 문장은 한 줄씩 밀려 올라옴
//   · 섹션에 마우스를 올리면 큰 번호가 사선 해칭으로 바뀌며 밀려남
//   · SKILLS 항목 / WORKFLOW 단계는 순서대로 등장, 올리면 줄이 보라색으로 채워짐
//   · SNS 링크에 올리면 커서 옆에 이름표

// 본문 표기 → 화면: '\n' 은 줄바꿈, **강조** 는 진한 글자 (strings.js 의 about.body / background / approach)
function RichText({ text }) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="ab-line rv-line" style={{ '--d': i }}><span>
      {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={j} className="ab-em">{part.slice(2, -2)}</strong>
          : part,
      )}
    </span></span>
  ))
}

// 섹션 한 줄 = 왼쪽(번호·라벨) + 오른쪽(내용)
function Sec({ n, label, wide, children }) {
  return (
    <section className="ab-sec grid12 hatch-host" data-reveal>
      <Cross pos="tl" />
      <h2 className="ab-sec__head">
        <span className="ab-sec__n rv"><span className="hatch-num">{n}</span></span>
        <span className="sys-label ab-sec__label rv" style={{ '--d': 1 }}>{label}</span>
      </h2>
      <div className={`ab-sec__body rv ${wide ? 'ab-sec__body--wide' : ''}`} style={{ '--d': 2 }}>{children}</div>
    </section>
  )
}

export default function About() {
  const { lang } = useLanguage()
  const t = strings.about
  const learning = strings.evolution.exploring
  let n = 0
  const num = () => pad2(++n)
  const root = useRef(null)
  useReveal(root)
  const [tag, bind] = useCursorTag()

  return (
    <div className="ab" ref={root}>
      {tag}
      <div className="container">
        <PageTitle word="about" live label={strings.profile.name} note={[strings.hero.eyebrow[lang], 'PROFILE — WORKFLOW']} />

        {/* PROFILE · BACKGROUND · APPROACH 를 왼쪽에, 사진은 오른쪽에 붙어서 따라옴 */}
        <div className="ab-lead">
        <div className="ab-lead__secs">
        <Sec n={num()} label={t.profileLabel[lang]}>
          <p className="ab-text ab-text--lead"><RichText text={t.body[lang]} /></p>
          {/* SNS 링크 — 항목·주소는 strings.js → contact.links (Contact 페이지와 같은 목록) */}
          <ul className="ab-links sys-label">
            {strings.contact.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" {...bind(`${l.label} ↗`)}>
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
        </div>
        {/* [사진교체] public/assets/about/profile-v2.jpg (머리 위·양옆 여백을 잘라낸 원본) */}
        <figure className="ab-photo">
          <img src={asset('/assets/about/profile-v2.jpg')} alt={strings.profile.name} decoding="async" />
          <figcaption className="sys-label ab-photo__cap">{strings.profile.name}</figcaption>
        </figure>
        </div>

        <Sec n={num()} label={t.skillsLabel[lang]} wide>
          <div className="ab-skills">
            {t.skillGroups.map((g) => (
              <div key={g.label.en} className="ab-skills__group">
                <h3 className="sys-label ab-skills__label">{g.label[lang]}</h3>
                <ul className="ab-skills__list">
                  {g.items.map((item, i) => <li key={item} style={{ '--k': i }}>{item}</li>)}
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
              <li key={w.step} className="ab-flow__step" style={{ '--k': i }}>
                <span className="sys-label ab-flow__n">{pad2(i + 1)}</span>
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
