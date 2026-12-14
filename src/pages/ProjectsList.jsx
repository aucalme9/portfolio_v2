import { useLanguage } from '../i18n/LanguageContext'
import { projects } from '../data/projects'
import PageTitle from '../components/PageTitle'
import WorkIndex from '../components/WorkIndex'

// Projects — 큰 제목 + 작업 인덱스. 작업 내용은 src/data/projects.js
// [여백조정] 목록 위·아래 여백(rem)
const LIST_PAD = { paddingTop: '0rem', paddingBottom: '7rem' }

export default function ProjectsList() {
  const { lang } = useLanguage()
  const n = String(projects.length).padStart(2, '0')

  return (
    <div className="page-blocks">
      <section style={LIST_PAD}>
        <div className="container">
          <PageTitle
            word="works"
            count={`(${n})`}
            label="INDEX"
            live
            note={[lang === 'ko' ? '외주 · 수상 · 졸업전시 · 자동화' : 'CLIENT · AWARD · GRADUATION · AUTOMATION', `01 — ${n}`]}
          />
          <WorkIndex projects={projects} />
        </div>
      </section>
    </div>
  )
}
