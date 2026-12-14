// ═══════════════════════════════════════════════════════════════════════════
//  프로젝트 상세 '맵핑 예시' — 왼쪽 설명(표면 전환·픽셀맵) + 오른쪽 3D 뷰어(화면 절반 이상)
//   · 3D 구조물/카메라  : src/components/mapping/mappingEngine.js
//   · 씌우는 콘텐츠      : src/components/mapping/contentSource.js
//   · 프로젝트별 값      : src/data/projects.js → mapping (media / modes)
//   · 라벨·설명 텍스트   : src/i18n/strings.js → mapping
//   · 레이아웃/색        : src/components/MappingStage.css
//  three.js 가 크기 때문에 ProjectDetail 에서 lazy 로 불러옵니다(첫 화면 로딩에 영향 없음).
// ═══════════════════════════════════════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import { strings } from '../i18n/strings'
import { useTheme } from '../theme/ThemeContext'
import { createMappingEngine, hasWebGL } from './mapping/mappingEngine'
import { createContentSource } from './mapping/contentSource'
import { Cross, Fig } from './Marks'
import './MappingStage.css'

const ALL_MODES = ['split', 'walls', 'dome'] // 엔진이 지원하는 표면 전체
// [분류값] 기본으로 보여줄 표면 = 분할 → 3면 벽 (반구형 'dome' 은 projects.js 의 mapping.modes 에 넣을 때만)
const DEFAULT_MODES = ['split', 'walls']
const PURPLE = '#8a5bff'

// 픽셀맵 카드 — 콘텐츠 원본 위에 '어느 영역이 어느 화면으로 가는지' 구획을 겹쳐 표시
function PixelMap({ source, regions }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !source) return
    const ctx = canvas.getContext('2d')
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible || document.hidden) return
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = Math.max(1, Math.round(rect.width * dpr))
      const H = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H }

      ctx.fillStyle = '#0a0a0b'
      ctx.fillRect(0, 0, W, H)
      try { ctx.drawImage(source.drawable, 0, 0, W, H) } catch { /* 아직 로딩 중 */ }

      // 사용되지 않는 영역은 어둡게
      ctx.fillStyle = 'rgba(10,10,11,0.72)'
      const used = regions.reduce(
        (a, r) => ({ v0: Math.min(a.v0, r.v0), v1: Math.max(a.v1, r.v1) }),
        { v0: 1, v1: 0 },
      )
      if (regions.length) {
        ctx.fillRect(0, 0, W, (1 - used.v1) * H)
        ctx.fillRect(0, (1 - used.v0) * H, W, used.v0 * H)
      }

      // 구획선 + 라벨 (UV 의 v 는 아래가 0 → 캔버스 y 는 뒤집어서)
      ctx.strokeStyle = PURPLE
      ctx.lineWidth = Math.max(1, dpr)
      ctx.font = `${10 * dpr}px "IBM Plex Mono", monospace`
      ctx.textBaseline = 'top'
      regions.forEach((r) => {
        const x = r.u0 * W
        const y = (1 - r.v1) * H
        const w = (r.u1 - r.u0) * W
        const h = (r.v1 - r.v0) * H
        ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1)
        const tw = ctx.measureText(r.label).width
        ctx.fillStyle = '#0a0a0b'
        ctx.fillRect(x + 1, y + 1, tw + 6 * dpr, 14 * dpr)
        ctx.fillStyle = '#ededf0'
        ctx.fillText(r.label, x + 4 * dpr, y + 3 * dpr)
      })
    }
    draw()
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [source, regions])

  return <canvas ref={canvasRef} className="mapping-card__pixelmap" aria-hidden="true" />
}

export default function MappingStage({ project, lang, fig = 'B' }) {
  const t = strings.mapping
  const cfg = project.mapping || {}
  const modes = (cfg.modes || DEFAULT_MODES).filter((m) => ALL_MODES.includes(m))
  const [mode, setMode] = useState(modes[0] || 'split')
  // 처음 환경은 사이트 모드를 따름: 다크 → 'night' / 라이트 → 'day'. 뷰어의 DAY / NIGHT 버튼으로 따로 전환 가능
  const { theme } = useTheme()
  const [time, setTime] = useState(() => (theme === 'light' ? 'day' : 'night'))
  const [regions, setRegions] = useState([])
  const [source, setSource] = useState(null)
  const [webgl] = useState(() => hasWebGL())
  const viewportRef = useRef(null)
  const engineRef = useRef(null)

  // 엔진 생성/정리 — 프로젝트(media)가 바뀔 때만 다시 만듦
  useEffect(() => {
    if (!webgl || !viewportRef.current) return
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const src = createContentSource({ media: cfg.media, label: `P.${project.index}` })
    const engine = createMappingEngine({
      container: viewportRef.current,
      source: src,
      initialMode: modes[0] || 'split',
      initialTime: time,
      reducedMotion,
    })
    engineRef.current = engine
    setSource(src)
    setMode(modes[0] || 'split')
    setRegions(engine.getRegions(modes[0] || 'split'))
    return () => {
      engine.dispose()
      src.dispose()
      engineRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webgl, project.slug, cfg.media])

  const selectMode = (m) => {
    setMode(m)
    engineRef.current?.setMode(m)
    setRegions(engineRef.current?.getRegions(m) || [])
  }

  useEffect(() => {
    const t2 = theme === 'light' ? 'day' : 'night'
    setTime(t2)
    engineRef.current?.setTime(t2)
  }, [theme])

  const toggleTime = () => {
    const next = time === 'night' ? 'day' : 'night'
    setTime(next)
    engineRef.current?.setTime(next)
  }

  const info = t.modes[mode]
  const sourceLabel = cfg.media ? t.sourceMedia : t.sourceTest

  return (
    <section className="mapx" aria-label={t.label[lang]}>
      {/* ── 왼쪽: 제목 / 설명 / 표면 전환 / 표면 정보 / 픽셀맵 ── */}
      <div className="mapx__text">
        <span className="sys-label mapx__kicker">{t.label[lang]}</span>
        <h2 className="mapx__title">{t.title[lang]}</h2>
        <p className="mapx__intro">{t.intro[lang]}</p>

        <div className="mapx__info">
          <p className="mapx__name">{info.name[lang]}</p>
          <p className="mapx__desc">{info.desc[lang]}</p>
          <ul className="mapx__facts sys-label">
            {info.facts.map((f) => (
              <li key={f.k}><span>{f.k}</span><span>{f.v}</span></li>
            ))}
          </ul>
        </div>

        <div className="mapx__map">
          {webgl && source ? (
            <PixelMap source={source} regions={regions} />
          ) : (
            <div className="mapping-card__pixelmap mapping-card__pixelmap--empty" />
          )}
          <p className="sys-label mapx__map-cap">{t.pixelMap[lang]} · {regions.length}</p>
        </div>
      </div>

      {/* ── 오른쪽: 3D 뷰어 ── */}
      <figure className="mapx__fig">
        <Cross pos="tl" /><Cross pos="tr" /><Cross pos="bl" /><Cross pos="br" />
        <div className="mapping__stage">
          <div className="mapping__viewport" ref={viewportRef}>
            {!webgl && <div className="mapping__fallback sys-label">{t.noWebgl[lang]}</div>}
          </div>

          {/* 좌상단 — 현재 표면 라벨 + 바로 아래 표면 전환 버튼 */}
          <div className="mapping__corner">
            <div className="mapping__tag sys-label">
              <span className="mapping__tag-key">P.{project.index}</span>
              <span>{info.name[lang]} · {t[time][lang]}</span>
            </div>
            {modes.length > 1 && (
              <div className="mapping__modes" role="tablist" aria-label={t.surfaces[lang]}>
                {modes.map((m, i) => (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={mode === m}
                    className={`mapping__mode sys-label${mode === m ? ' is-active' : ''}`}
                    onClick={() => selectMode(m)}
                  >
                    <span className="mapping__mode-n">{String(i + 1).padStart(2, '0')}</span>
                    {t.modes[m].tab[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {webgl && (
            <div className="mapping__zoom">
              <button className="mapping__btn" onClick={() => engineRef.current?.zoom(0.8)} aria-label={t.zoomIn[lang]}>+</button>
              <button className="mapping__btn" onClick={() => engineRef.current?.zoom(1.25)} aria-label={t.zoomOut[lang]}>−</button>
              <button className="mapping__btn mapping__btn--reset" onClick={() => engineRef.current?.resetView()} aria-label={t.reset[lang]}>⟲</button>
              <button
                className={`mapping__btn mapping__btn--time sys-label is-${time}`}
                onClick={toggleTime}
                aria-label={time === 'night' ? t.toDay[lang] : t.toNight[lang]}
                aria-pressed={time === 'day'}
              >
                <span aria-hidden="true">{time === 'night' ? '☾' : '☀'}</span>
                <span>{t[time][lang]}</span>
              </button>
            </div>
          )}

          <div className="mapping__hint sys-label">
            <span>{t.hint[lang]}</span>
            <span className="mapping__hint-src">{sourceLabel[lang]}</span>
          </div>
        </div>
        <figcaption className="pd-fig__cap"><Fig n={fig}>{t.label[lang]}</Fig></figcaption>
      </figure>
    </section>
  )
}
