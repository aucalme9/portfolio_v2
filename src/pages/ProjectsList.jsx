import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import { blockStyle } from '../utils/layout'
import './ProjectsList.css'

// Projects — 작업 카드 목록 (단순 그리드). 카드 내용은 src/data/projects.js
const BLOCKS = {
  list: { order: 1, minHeight: 0, padTop: 5, padBottom: 7 },
}

export default function ProjectsList() {
  const { lang } = useLanguage()

  return (
    <div className="page-blocks">
      <section className="projects-list" style={blockStyle(BLOCKS.list)}>
        <div className="container">
          <h1 className="sys-label projects-list__label">
            {strings.nav.projects[lang]}
            <span className="projects-list__count">{String(projects.length).padStart(2, '0')}</span>
          </h1>
          <div className="projects-list__grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
