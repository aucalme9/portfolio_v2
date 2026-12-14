import { lazy, Suspense, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { getProjectBySlug } from '../data/projects'
import ProjectVideo from '../components/ProjectVideo'
import ProcessGraph from '../components/ProcessGraph'
import { asset } from '../utils/asset'
import { Cross, Fig, Measure } from '../components/Marks'
import './ProjectDetail.css'

// 맵핑 예시 3D 뷰어 — three.js 가 무거워서 맵핑이 있는 상세 페이지에서만 따로 불러옴
const MappingStage = lazy(() => import('../components/MappingStage'))

// 프로젝트 상세 — 에디토리얼 레이아웃
//  1) 헤드: 좌하단 큰 제목 + 우측 정렬 메타 블록 (레퍼런스 포스터 방식)
//  잡지처럼 섹션마다 같은 머리(번호 · 제목 · 러닝헤드)와 같은 그리드를 씀
//  2) 01 VIDEO   — 본문 전체 폭
//  3) 02 MAPPING — 레일(설명) + 본문(3D 뷰어, 화면 절반 이상)
//  4) 03 NOTES   — 레일(역할·결과물·Tools) + 본문(리드 → 사진+글 → 와이드 사진 → 주요 작업 → 글+사진)
//  5) 04 PROCESS — 노드 그래프 전체 폭 / 다음 프로젝트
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

  // 메타 블록 (우측 정렬 굵은 글씨) — 빈 값은 생략
  const meta = [
    { k: strings.projectMeta.categoryLabel[lang], v: project.categoryLabel[lang] },
    project.year && { k: strings.projectMeta.yearLabel[lang], v: project.year },
    { k: L.tools[lang], v: project.tools.join(' / ') },
  ].filter(Boolean)

  // 스틸컷은 gallery 앞에서 3장만 (보여줄 사진·순서는 projects.js 의 gallery 순서로 조정)
  //  1장 = 세로 4:5 (글 옆) / 2장 = 가로 와이드 (본문 전체) / 3장 = 정사각 (글 옆)
  const STILL_COUNT = 3
  const stills = (project.gallery || []).slice(0, STILL_COUNT)

  // 본문 글 묶음 — 내용이 있는 것만 (빈 값은 자동 생략)
  const textA = [has(f.statement) && { label: L.statement, body: f.statement }, has(f.concept) && { label: L.concept, body: f.concept }].filter(Boolean)
  const textB = [has(f.process) && { label: L.process, body: f.process }].filter(Boolean)
  // 사이드 레일(왼쪽) — 잡지의 팩트 박스
  const side = [
    has(project.role) && { label: L.role, body: project.role[lang] },
    has(f.result) && { label: L.result, body: f.result[lang] },
    { label: L.tools, body: project.tools.join(' / '), mono: true },
  ].filter(Boolean)

  // 섹션 번호 · FIG 번호 (있는 섹션만 순서대로)
  const S = strings.projectSections
  const sections = [
    'video',
    project.mapping && 'mapping',
    'notes',
    project.flow && 'process',
  ].filter(Boolean)
  const no = (k) => String(sections.indexOf(k) + 1).padStart(2, '0')
  const figs = 'ABCDEFGH'
  let fi = 1
  const figMap = project.mapping ? figs[fi++] : null
  const figStill = stills.length ? figs[fi++] : null
  const figFlow = figs[fi++]

  // 섹션 머리 — 굵은 선 + 번호 + 제목 + 오른쪽 러닝헤드(P.번호 — 프로젝트명)
  const Head = ({ k }) => (
    <header className="pd-shead">
      <span className="sys-label pd-shead__n">{no(k)}</span>
      <h2 className="pd-shead__title">{S[k].en}</h2>
      <span className="sys-label pd-shead__ko">{S[k].ko}</span>
      <span className="sys-label pd-shead__run">P.{project.index} — {project.title[lang]}</span>
    </header>
  )
  const Para = ({ x }) => (
    <div className="pd-para">
      <h3 className="sys-label pd-para__label">{x.label[lang]}</h3>
      <p className="pd-text">{x.body[lang]}</p>
    </div>
  )
  const Still = ({ i }) => stills[i] ? (
    <figure className={`pd-still pd-still--${i + 1}`}>
      <img src={asset(stills[i])} alt={`${project.title[lang]} still ${i + 1}`} loading="lazy" />
      <figcaption className="pd-fig__cap"><Fig n={`${figStill}.${i + 1}`}>STILL</Fig></figcaption>
    </figure>
  ) : null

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

        {/* ════ 섹션들 — 모두 같은 머리(Head) + 같은 그리드
             [레이아웃] 전체 폭 섹션: 영상 · 프로세스
                        레일(왼쪽 4칸) + 본문(오른쪽 8칸): 맵핑 예시 · 노트
             [레이아웃조정] ProjectDetail.css → .pd-s / .pd-rail / .pd-main ════ */}

        {/* ── 영상 (본문 전체 폭) — 영상이 없으면(ALD) 대표 이미지 ── */}
        <section className="pd-s">
          <Head k="video" />
          <figure className="pd-fig">
            {project.video ? (
              <ProjectVideo youtubeId={project.video?.youtubeId} src={project.video?.src} poster={project.video?.poster} thumbs={project.video?.thumbs} labels={lang === 'ko' ? { highlight: '하이라이트', full: '전체 영상 — YOUTUBE' } : { highlight: 'HIGHLIGHT', full: 'FULL VERSION — YOUTUBE' }} />
            ) : (
              <img className="pd-cover" src={asset(project.cover)} alt={project.title[lang]} />
            )}
            <figcaption className="pd-fig__cap"><Fig n="A">{project.video ? 'VIDEO' : 'SYSTEM'}</Fig></figcaption>
          </figure>
        </section>

        {/* ── 맵핑 예시 (projects.js 의 mapping 이 있을 때만) — src/components/MappingStage.css ── */}
        {project.mapping && (
          <section className="pd-s">
            <Head k="mapping" />
            <Suspense fallback={<div className="pd-mapping__loading sys-label">LOADING MAPPING EXAMPLE…</div>}>
              <MappingStage key={project.slug} project={project} lang={lang} fig={figMap} />
            </Suspense>
          </section>
        )}

        {/* ── 노트: 왼쪽 레일 = 역할·결과물·Tools / 오른쪽 본문 = 리드 → 사진+글 → 와이드 사진 → 주요 작업 → 글+사진 ── */}
        <section className="pd-s">
          <Head k="notes" />
          <div className="pd-split">
            <aside className="pd-rail">
              <dl className="pd-facts">
                {side.map((x) => (
                  <div key={x.label.en}>
                    <dt className="sys-label">{x.label[lang]}</dt>
                    <dd className={x.mono ? 'sys-label pd-tools' : ''}>{x.body}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="pd-main">
              {has(f.overview) && <p className="pd-lead">{f.overview[lang]}</p>}

              {(stills[0] || textA.length > 0) && (
                <div className="pd-pair">
                  <Still i={0} />
                  {textA.length > 0 && <div className="pd-pair__text">{textA.map((x) => <Para key={x.label.en} x={x} />)}</div>}
                </div>
              )}

              <Still i={1} />

              {f.keyWork?.length > 0 && (
                <div className="pd-para">
                  <h3 className="sys-label pd-para__label">{L.keyWork[lang]}</h3>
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

              {(stills[2] || textB.length > 0) && (
                <div className="pd-pair pd-pair--rev">
                  {textB.length > 0 && <div className="pd-pair__text">{textB.map((x) => <Para key={x.label.en} x={x} />)}</div>}
                  <Still i={2} />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── 프로세스 노드 그래프 (전체 폭) — 내용은 projects.js 의 flow ── */}
        {project.flow && (
          <section className="pd-s">
            <Head k="process" />
            <figure className="pd-fig">
              <ProcessGraph key={project.slug} flow={project.flow} lang={lang} />
              <figcaption className="pd-fig__cap"><Fig n={figFlow}>{L.flow[lang]}</Fig></figcaption>
            </figure>
          </section>
        )}

        {/* ── 6. 다음 프로젝트 ────────────────────────────────────── */}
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
