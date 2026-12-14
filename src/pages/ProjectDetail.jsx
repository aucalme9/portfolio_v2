import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { getProjectBySlug } from '../data/projects'
import ProjectGallery from '../components/ProjectGallery'
import ProjectVideo from '../components/ProjectVideo'
import ProcessGraph from '../components/ProcessGraph'
import { asset } from '../utils/asset'
import { Cross, Fig, Measure } from '../components/Marks'
import './ProjectDetail.css'

// 프로젝트 상세 — 에디토리얼 레이아웃
//  1) 헤드: 좌하단 큰 제목 + 우측 정렬 메타 블록 (레퍼런스 포스터 방식)
//  2) 미디어: FIG.A 영상 / FIG.B 스틸컷 (모서리 십자 표시)
//  3) 본문: 좁은 단 두 개를 엇갈리게 — 왼쪽 핵심 내용, 오른쪽 주요 작업·Tools
//  4) 다음 프로젝트
//  [내용수정] 전부 src/data/projects.js / 섹션 제목은 strings.js → project.*
//  [레이아웃조정] src/pages/ProjectDetail.css (.pd-*)

// {ko, en} 텍스트가 실제로 채워져 있는지 (빈 문자열이면 숨김)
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

  // 선택 섹션 (projects.js 에 넣었을 때만 표시) — 핵심 내용 아래 이어서 나옴
  const extras = [
    has(f.statement) && { key: 'statement', label: L.statement, body: f.statement },
    has(f.concept) && { key: 'concept', label: L.concept, body: f.concept },
    has(f.process) && { key: 'process', label: L.process, body: f.process },
    has(f.result) && { key: 'result', label: L.result, body: f.result },
    has(project.role) && { key: 'role', label: L.role, body: project.role },
  ].filter(Boolean)

  // 메타 블록 (우측 정렬 굵은 글씨) — 빈 값은 생략
  const meta = [
    { k: strings.projectMeta.categoryLabel[lang], v: project.categoryLabel[lang] },
    project.year && { k: strings.projectMeta.yearLabel[lang], v: project.year },
    { k: L.tools[lang], v: project.tools.join(' / ') },
  ].filter(Boolean)

  let n = 0
  const num = () => String(++n).padStart(2, '0')

  return (
    <article className="pd">
      <div className="container">
        {/* [내용수정] 뒤로가기 링크 텍스트는 strings.js → project.back */}
        <Link to="/projects" className="sys-label pd-back">{L.back[lang]}</Link>

        {/* ── 1. 헤드 ─────────────────────────────────────────────── */}
        <header className="pd-head grid12">
          <Cross pos="tl" />
          <div className="pd-head__main">
            <span className="sys-label pd-head__index"><span className="tri" /> P.{project.index}</span>
            <h1 className="pd-title">{project.title[lang]}</h1>
            <p className="pd-subtitle">{project.subtitle[lang]}</p>
            <Measure label="A" dir="v" className="pd-head__measure" />
          </div>
          <dl className="pd-meta">
            {meta.map((m) => (
              <div key={m.k} className="pd-meta__row">
                <dt className="sys-label">{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ── 2. 미디어 ───────────────────────────────────────────── */}
        <section className="pd-media">
          {/* 영상이 없는 프로젝트(ALD 등)는 대표 이미지(cover)를 FIG.A 로 */}
          {project.video ? (
            <figure className="pd-fig">
              <Cross pos="tl" /><Cross pos="tr" /><Cross pos="bl" /><Cross pos="br" />
              <ProjectVideo youtubeId={project.video?.youtubeId} src={project.video?.src} poster={project.video?.poster} thumbs={project.video?.thumbs} labels={lang === 'ko' ? { highlight: '하이라이트', full: '전체 영상 — YOUTUBE' } : { highlight: 'HIGHLIGHT', full: 'FULL VERSION — YOUTUBE' }} />
              <figcaption className="pd-fig__cap"><Fig n="A">VIDEO</Fig></figcaption>
            </figure>
          ) : project.cover && (
            <figure className="pd-fig">
              <Cross pos="tl" /><Cross pos="tr" /><Cross pos="bl" /><Cross pos="br" />
              <img className="pd-cover" src={asset(project.cover)} alt={project.title[lang]} />
              <figcaption className="pd-fig__cap"><Fig n="A">SYSTEM</Fig></figcaption>
            </figure>
          )}
          {project.gallery?.length > 0 && (
            <figure className="pd-fig pd-fig--stills">
              <Cross pos="tl" /><Cross pos="tr" />
              <ProjectGallery key={project.slug} images={project.gallery} title={project.title[lang]} />
              <figcaption className="pd-fig__cap"><Fig n="B">STILLS</Fig></figcaption>
            </figure>
          )}
          {/* 프로세스 노드 그래프 — 내용은 projects.js 의 flow */}
          {project.flow && (
            <figure className="pd-fig">
              <Cross pos="tl" /><Cross pos="tr" />
              <ProcessGraph key={project.slug} flow={project.flow} lang={lang} />
              <figcaption className="pd-fig__cap"><Fig n={project.gallery?.length > 0 ? 'C' : 'B'}>{L.flow[lang]}</Fig></figcaption>
            </figure>
          )}
        </section>

        {/* ── 3. 본문 ─────────────────────────────────────────────── */}
        <section className="pd-body grid12">
          <div className="pd-col pd-col--left">
            {has(f.overview) && (
              <div className="pd-sec">
                <h2 className="sys-label pd-sec__label"><span className="pd-sec__n">{num()}</span>{L.overview[lang]}</h2>
                <p className="pd-lead">{f.overview[lang]}</p>
              </div>
            )}
            {extras.map((s) => (
              <div key={s.key} className="pd-sec">
                <h2 className="sys-label pd-sec__label"><span className="pd-sec__n">{num()}</span>{s.label[lang]}</h2>
                <p className="pd-text">{s.body[lang]}</p>
              </div>
            ))}
          </div>

          <div className="pd-col pd-col--right">
            {f.keyWork?.length > 0 && (
              <div className="pd-sec">
                <h2 className="sys-label pd-sec__label"><span className="pd-sec__n">{num()}</span>{L.keyWork[lang]}</h2>
                <ol className="pd-list">
                  {f.keyWork.map((it, i) => (
                    <li key={i}>
                      <span className="sys-label pd-list__n">{String(i + 1).padStart(2, '0')}</span>
                      <span>{it[lang]}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="pd-sec">
              <h2 className="sys-label pd-sec__label"><span className="pd-sec__n">{num()}</span>{L.tools[lang]}</h2>
              <p className="sys-label pd-tools">{project.tools.join(' / ')}</p>
            </div>
          </div>
        </section>

        {/* ── 4. 다음 프로젝트 ────────────────────────────────────── */}
        {nextProject && (
          <nav className="pd-next">
            <Cross pos="tl" />
            <span className="sys-label pd-next__label">{L.nextProject[lang]} — P.{nextProject.index}</span>
            <Link to={`/projects/${nextProject.slug}`} className="pd-next__link">
              <span className="pd-next__title">{nextProject.title[lang]}</span>
              <span className="pd-next__arrow" aria-hidden="true">→</span>
            </Link>
            <span className="pd-next__sub">{nextProject.subtitle[lang]}</span>
          </nav>
        )}
      </div>
    </article>
  )
}
