import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import { blockStyle } from '../utils/layout'
import './Home.css'

// Home — 소개 문구(Hero) + 작업 3개 카드. 장식 요소 없이 내용 위주로 구성.
//  [내용수정] 소개 문구 = strings.js → hero.* / 작업 카드 = projects.js
//  [순서·여백] 아래 BLOCKS (항목 설명은 src/utils/layout.js)
const BLOCKS = {
  hero:  { order: 1, minHeight: 0, padTop: 6, padBottom: 4 },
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
          <h2 className="sys-label home-works__label">{strings.home.worksLabel[lang]}</h2>
          <div className="home-works__grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
