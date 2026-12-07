import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import Hero from '../components/Hero'
import WorkIndex from '../components/WorkIndex'
import { blockStyle } from '../utils/layout'
import './Home.css'

// Home — 타이포그래피 포스터(Hero) + 작업 인덱스.
//  [내용수정] 문구 = strings.js → hero.* / home.worksLabel, 작업 = projects.js
//  [순서·여백] 아래 BLOCKS (항목 설명은 src/utils/layout.js)
const BLOCKS = {
  hero:  { order: 1, minHeight: 0, padTop: 4, padBottom: 6 },
  works: { order: 2, minHeight: 0, padTop: 0, padBottom: 7 },
}

export default function Home() {
  const { lang } = useLanguage()

  return (
    <div className="page-blocks">
      <Hero style={blockStyle(BLOCKS.hero)} />

      <section className="home-works" style={blockStyle(BLOCKS.works)}>
        <div className="container">
          {/* [내용수정] 라벨 텍스트는 strings.js → home.worksLabel */}
          <h2 className="sys-label home-works__label">
            <span className="tri" />
            {strings.home.worksLabel[lang]}
          </h2>
          <WorkIndex projects={projects} />
        </div>
      </section>
    </div>
  )
}
