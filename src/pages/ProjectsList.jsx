import { useLanguage } from '../i18n/LanguageContext'
import { projects } from '../data/projects'
import PageTitle from '../components/PageTitle'
import WorkIndex from '../components/WorkIndex'
import { blockStyle } from '../utils/layout'

// Projects — 큰 제목 + 작업 인덱스. 작업 내용은 src/data/projects.js
const BLOCKS = {
  list: { order: 1, minHeight: 0, padTop: 0, padBottom: 7 },
}

export default function ProjectsList() {
  const { lang } = useLanguage()
  const n = String(projects.length).padStart(2, '0')

  return (
    <div className="page-blocks">
      <section style={blockStyle(BLOCKS.list)}>
        <div className="container">
          <PageTitle
            word="works"
            count={`(${n})`}
            label="INDEX"
            note={[lang === 'ko' ? '외주 · 수상 · 졸업전시' : 'CLIENT · AWARD · GRADUATION', `01 — ${n}`]}
          />
          <WorkIndex projects={projects} />
        </div>
      </section>
    </div>
  )
}
