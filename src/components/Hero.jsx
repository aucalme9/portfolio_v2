import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import './Hero.css'

// style 은 Home 의 BLOCKS.hero (순서·상하 높이·안쪽 여백)에서 전달됩니다.
export default function Hero({ style }) {
  const { lang } = useLanguage()
  const titleLines = strings.hero.title[lang].split('\n')

  return (
    // [상하여백·높이·순서] src/pages/Home.jsx 의 BLOCKS.hero 에서 조절
    <section className="hero" style={style}>
      <div className="container hero__inner">
        {/* 상단 메타 줄: 직함 라벨 */}
        <div className="hero__meta sys-label">
          {/* [내용수정] 직함 텍스트는 strings.js → hero.eyebrow */}
          <span>{strings.hero.eyebrow[lang]}</span>
        </div>

        {/* 메인 타이틀. [내용수정] 문구·줄바꿈(\n)은 strings.js → hero.title
            [레이아웃조정] 글자 크기(--fs-hero)·줄폭(max-width)은 Hero.css → .hero__title */}
        <h1 className="hero__title">
          {titleLines.map((line, i) => (
            <span key={i} className="hero__title-line">
              {line}
            </span>
          ))}
        </h1>

        {/* [내용수정] 설명 문단은 strings.js → hero.description
            [레이아웃조정] 상단 간격·줄폭은 Hero.css → .hero__desc */}
        <p className="hero__desc">{strings.hero.description[lang]}</p>
      </div>
    </section>
  )
}
