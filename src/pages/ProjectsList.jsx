import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import { pad2 } from '../utils/format'
import PageTitle from '../components/PageTitle'
import WorkIndex from '../components/WorkIndex'

// Projects — 큰 제목 + 작업 인덱스. 작업 내용은 src/data/projects.js
// [여백조정] 목록 위·아래 여백(rem)
const LIST_PAD = { paddingTop: '0rem', paddingBottom: '7rem' }

export default function ProjectsList() {
  const { lang } = useLanguage()
  const n = pad2(projects.length)

  return (
    <div className="page-blocks">
      <section style={LIST_PAD}>
        <div className="container">
          <PageTitle
            word="works"
            count={`(${n})`}
            label="INDEX"
            live
            note={[strings.footer.categories[lang], `01 — ${n}`]}
          />
          <WorkIndex projects={projects} />
        </div>
      </section>
    </div>
  )
}
