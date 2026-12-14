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
//  2) 영상: FIG.A — 본문 전체 폭
//  3) 맵핑 예시: 왼쪽 설명 + 오른쪽 3D 뷰어(화면 절반 이상) — projects.js 의 mapping
//  4) 설명 + 스틸컷: 글 묶음과 스틸컷을 한 줄씩 좌우 번갈아 엇갈리게 배치
//  5) 프로세스 노드 그래프 / 다음 프로젝트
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

  // 설명 글 묶음 — 묶음 하나가 스틸컷 한 장과 짝을 이룸 (내용이 있는 것만)
  //  [순서 변경] 아래 배열 순서 = 화면 순서
  const sec = (key, label, body, kind = 'text') => ({ key, label, body, kind })
  const chunks = [
    [has(f.overview) && sec('overview', L.overview, f.overview, 'lead')],
    [has(f.statement) && sec('statement', L.statement, f.statement), has(f.concept) && sec('concept', L.concept, f.concept)],
    [has(f.process) && sec('process', L.process, f.process)],
    [f.keyWork?.length > 0 && sec('keyWork', L.keyWork, f.keyWork, 'list')],
    [has(f.result) && sec('result', L.result, f.result), has(project.role) && sec('role', L.role, project.role), sec('tools', L.tools, project.tools.join(' / '), 'tools')],
  ].map((c) => c.filter(Boolean)).filter((c) => c.length)
  let n = 0
  chunks.flat().forEach((x) => { x.n = String(++n).padStart(2, '0') })

  // 스틸컷은 gallery 앞에서 3장만 (보여줄 사진·순서는 projects.js 의 gallery 순서로 조정)
  const STILL_COUNT = 3
  const stills = (project.gallery || []).slice(0, STILL_COUNT)
  const rows = Array.from({ length: Math.max(chunks.length, stills.length) }, (_, i) => ({ text: chunks[i], still: stills[i] }))

  // FIG 번호: A 영상(또는 대표 이미지) → B 맵핑 → 스틸컷 → 프로세스
  const figs = 'ABCDEFGH'
  let fi = 1
  const figMap = project.mapping ? figs[fi++] : null
  const figStill = stills.length ? figs[fi++] : null
  const figFlow = figs[fi++]

  const Text = ({ s }) => (
    <div className="pd-sec">
      <h2 className="sys-label pd-sec__label"><span className="pd-sec__n">{s.n}</span>{s.label[lang]}</h2>
      {s.kind === 'lead' && <p className="pd-lead">{s.body[lang]}</p>}
      {s.kind === 'text' && <p className="pd-text">{s.body[lang]}</p>}
      {s.kind === 'tools' && <p className="sys-label pd-tools">{s.body}</p>}
      {s.kind === 'list' && (
        <ol className="pd-list">
          {s.body.map((it, i) => (
            <li key={i}>
              <span className="sys-label pd-list__n">{String(i + 1).padStart(2, '0')}</span>
              <span>{it[lang]}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )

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

        {/* ── 2. 영상 (본문 전체 폭) ─────────────────────────────── */}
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
        </section>

        {/* ── 3. 맵핑 예시 (projects.js 의 mapping 이 있을 때만) ───────
            [레이아웃조정] src/components/MappingStage.css */}
        {project.mapping && (
          <div className="pd-mapping">
            <Suspense fallback={<div className="pd-mapping__loading sys-label">LOADING MAPPING EXAMPLE…</div>}>
              <MappingStage key={project.slug} project={project} lang={lang} fig={figMap} />
            </Suspense>
          </div>
        )}

        {/* ── 4. 설명 + 스틸컷 — 한 줄에 글 묶음 하나 + 스틸컷 한 장, 좌우 번갈아 엇갈림 ──
            [레이아웃조정] ProjectDetail.css → .pd-row* */}
        <section className={`pd-detail${stills.length ? '' : ' pd-detail--text'}`}>
          {!stills.length && <h2 className="pd-detail__title">DETAIL</h2>}
          {rows.map((r, i) => (
            <div
              key={i}
              className={`pd-row grid12 pd-row--${i % 2 ? 'b' : 'a'}${r.still ? '' : ' pd-row--nostill'}${r.text ? '' : ' pd-row--notext'}`}
            >
              {r.still && (
                <figure className={`pd-still pd-still--${i + 1}`}>
                  <Cross pos="tl" /><Cross pos="br" />
                  <img src={asset(r.still)} alt={`${project.title[lang]} still ${i + 1}`} loading="lazy" />
                  <figcaption className="pd-fig__cap"><Fig n={`${figStill}.${i + 1}`}>STILL</Fig></figcaption>
                </figure>
              )}
              {i === 0 && stills.length > 0 && <h2 className="pd-detail__title pd-detail__title--v" aria-hidden="true">DETAIL</h2>}
              {r.text && (
                <div className="pd-row__text">
                  {r.text.map((x) => <Text key={x.key} s={x} />)}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* ── 5. 프로세스 노드 그래프 — 내용은 projects.js 의 flow ── */}
        {project.flow && (
          <section className="pd-media">
            <figure className="pd-fig">
              <Cross pos="tl" /><Cross pos="tr" />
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
