import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { getProjectBySlug } from '../data/projects'
import ProjectGallery from '../components/ProjectGallery'
import ProjectVideo from '../components/ProjectVideo'
import { blockStyle } from '../utils/layout'
import './ProjectDetail.css'

// 섹션(블럭) 레이아웃 설정 — 프로젝트 상세  (항목별 설명은 src/utils/layout.js 참고)
//  순서: 10 header / 20 media(영상·스틸컷) / 30 body(핵심 내용·주요 작업·Tools) / 40 next(다음 프로젝트)
//        — order 숫자로 재배치.
const BLOCKS = {
  header: { order: 10, minHeight: 0, padTop: 0, padBottom: 4 },
  media:  { order: 20, minHeight: 0, padTop: 0, padBottom: 4 },
  body:   { order: 30, minHeight: 0, padTop: 0, padBottom: 0 },
  next:   { order: 40, minHeight: 0, padTop: 4, padBottom: 0 },
}

// 페이지 최상위(뒤로가기 링크 + 블럭들) 바깥 상하 여백(rem)
const PAGE_PAD = { top: 4, bottom: 9 }

// {ko, en} 텍스트가 실제로 채워져 있는지 (빈 문자열이면 섹션 숨김)
const has = (v) => !!(v && (v.ko || v.en))

export default function ProjectDetail() {
  const { slug } = useParams()
  const { lang } = useLanguage()
  const project = getProjectBySlug(slug)

  // 다른 프로젝트로 이동하면(하단 NEXT PROJECT 등) 페이지 맨 위에서 시작
  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  if (!project) return <Navigate to="/projects" replace /> // 잘못된 slug 면 목록으로 되돌림

  const f = project.fields || {}
  const L = strings.project
  const nextProject = project.nextProject ? getProjectBySlug(project.nextProject) : null

  // ── 본문 섹션 목록 ───────────────────────────────────────────────────
  //  내용이 있는 섹션만 표시되고, 번호(01, 02 …)는 표시되는 순서대로 자동으로 매겨집니다.
  //  [섹션 제목] strings.js → project.*   /   [섹션 내용] projects.js → fields.*
  const sections = [
    has(f.overview) && { key: 'overview', label: L.overview, kind: 'text', body: f.overview },
    f.keyWork?.length && { key: 'keyWork', label: L.keyWork, kind: 'list', items: f.keyWork },
    has(f.concept) && { key: 'concept', label: L.concept, kind: 'text', body: f.concept },
    has(f.process) && { key: 'process', label: L.process, kind: 'text', body: f.process },
    has(f.result) && { key: 'result', label: L.result, kind: 'text', body: f.result },
    has(project.role) && { key: 'role', label: L.role, kind: 'text', body: project.role },
    { key: 'tools', label: L.tools, kind: 'tags', items: project.tools },
  ].filter(Boolean)
  sections.forEach((s, i) => { s.n = String(i + 1).padStart(2, '0') })

  return (
    <article
      className="project-detail"
      style={{ paddingTop: `${PAGE_PAD.top}rem`, paddingBottom: `${PAGE_PAD.bottom}rem` }}
    >
      <div className="container">
        {/* [내용수정] 뒤로가기 링크 텍스트는 strings.js → project.back */}
        <Link to="/projects" className="sys-label project-detail__back">
          {strings.project.back[lang]}
        </Link>

        <div className="page-blocks">
          {/* 블럭: 상세 헤더 (번호 / 제목 / 부제 / 카테고리·연도 / 툴 태그). 내용은 projects.js */}
          <header className="project-detail__header" style={blockStyle(BLOCKS.header)}>
            <span className="sys-label project-detail__index">P.{project.index}</span>
            <h1 className="project-detail__title">{project.title[lang]}</h1>
            <p className="project-detail__subtitle">{project.subtitle[lang]}</p>
            <ul className="project-detail__meta sys-label">
              <li>{strings.projectMeta.categoryLabel[lang]} · {project.categoryLabel[lang]}</li>
              {project.year && <li>{strings.projectMeta.yearLabel[lang]} · {project.year}</li>}
            </ul>
          </header>

          {/* 블럭: 미디어 — 영상(위, 크게) + 스틸컷(아래)
              [미디어첨부] 영상 = projects.js 의 video / 이미지 = gallery[]
              [레이아웃조정] ProjectDetail.css → .project-detail__media */}
          <div className="project-detail__media" style={blockStyle(BLOCKS.media)}>
            <ProjectVideo youtubeId={project.video?.youtubeId} src={project.video?.src} poster={project.video?.poster} />
            {project.gallery?.length > 0 && (
              <ProjectGallery key={project.slug} images={project.gallery} title={project.title[lang]} />
            )}
          </div>

          {/* 블럭: 본문 (좌: 번호·제목 / 우: 내용)
              [레이아웃조정] 좌측 라벨폭·간격은 ProjectDetail.css → .project-detail__sections */}
          <div className="project-detail__body" style={blockStyle(BLOCKS.body)}>
            <div className="project-detail__sections">
              {sections.map((s) => (
                <section key={s.key} className="project-detail__section">
                  <h2 className="sys-label project-detail__section-label">
                    <span className="project-detail__section-n">{s.n}</span>
                    {s.label[lang]}
                  </h2>

                  {s.kind === 'text' && <p className="project-detail__section-body">{s.body[lang]}</p>}

                  {/* 주요 작업 — 번호 붙은 한 줄 목록 */}
                  {s.kind === 'list' && (
                    <ol className="project-detail__list">
                      {s.items.map((it, i) => (
                        <li key={i}>
                          <span className="sys-label project-detail__list-n">{String(i + 1).padStart(2, '0')}</span>
                          <span>{it[lang]}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {s.kind === 'tags' && (
                    <ul className="project-detail__tool-list sys-label">
                      {s.items.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* 블럭: 다음 프로젝트 연결 (projects.js 의 nextProject slug) */}
          {nextProject && (
            <nav className="project-detail__next" style={blockStyle(BLOCKS.next)}>
              <span className="sys-label project-detail__next-label">{strings.project.nextProject[lang]}</span>
              <Link to={`/projects/${nextProject.slug}`} className="project-detail__next-link">
                <span className="sys-label">P.{nextProject.index}</span>
                <span className="project-detail__next-title">{nextProject.title[lang]}</span>
                <span className="project-detail__next-sub">{nextProject.subtitle[lang]}</span>
              </Link>
            </nav>
          )}
        </div>
      </div>
    </article>
  )
}
