// 상세 페이지 영상 칸 — 사이트에 올린 영상 파일(mp4) 또는 유튜브를 재생.
//  [미디어첨부] 값은 이 파일이 아니라 src/data/projects.js 의 video 에 입력:
//     video: { src: '/assets/.../파일.mp4', poster: '...' }        → 영상 파일 1개
//     video: { src: ['/…/1.mp4', '/…/2.mp4'], thumbs: ['/…/a.jpg', '/…/b.jpg'], poster: '...' }
//        → 여러 개: 플레이어 아래 썸네일 카드(CLIP 01 · 길이 · 진행 막대)로 전환, 끝나면 다음 영상 자동 재생
//     video: { youtubeId: '11자리ID' }                             → 유튜브 임베드
//     src 와 youtubeId 를 함께 넣으면 영상 파일(하이라이트) + 유튜브(전체 버전)를 버튼으로 전환
//  [레이아웃조정] 플레이어 비율(16:9)·테두리는 src/components/ProjectVideo.css → .project-video
import { useEffect, useRef, useState } from 'react'
import { asset } from '../utils/asset'
import './ProjectVideo.css'

const YT = 'yt'   // 탭 목록에서 유튜브 전체 버전을 가리키는 값

function YouTube({ id }) {
  return (
    <iframe
      src={`https://www.youtube.com/embed/${id}?rel=0`}
      title="Project video"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  )
}

// 초 → 00:15
const mmss = (t) => (Number.isFinite(t) ? `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.round(t % 60)).padStart(2, '0')}` : '--:--')

// 영상 길이만 미리 읽기 (파일 앞부분의 정보만 받음)
function useDurations(files) {
  const [d, setD] = useState({})
  useEffect(() => {
    const els = files.map((f) => {
      const v = document.createElement('video')
      v.preload = 'metadata'
      v.onloadedmetadata = () => setD((p) => ({ ...p, [f]: v.duration }))
      v.src = asset(f)
      return v
    })
    return () => els.forEach((v) => { v.removeAttribute('src'); v.load() })
  }, [files.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps
  return d
}

export default function ProjectVideo({ youtubeId, src, poster, thumbs = [], labels = { highlight: 'HIGHLIGHT', full: 'FULL VERSION — YOUTUBE' } }) {
  const files = Array.isArray(src) ? src : src ? [src] : []
  // 탭: 영상 파일들 (+ 유튜브 전체 버전)
  const tabs = [...files, ...(files.length && youtubeId ? [YT] : [])]
  const [i, setI] = useState(0)
  const [prog, setProg] = useState(0)     // 재생 중인 클립 진행률 0~1
  const videoRef = useRef(null)
  const clips = files.length > 1           // 여러 편이면 썸네일 카드 방식
  const dur = useDurations(clips ? files : [])

  const go = (n) => {
    setI(n)
    setProg(0)
    if (tabs[n] !== YT) requestAnimationFrame(() => videoRef.current?.play().catch(() => {}))
  }
  const tabLabel = (t, n) => {
    if (t === YT) return labels.full
    if (youtubeId && files.length === 1) return labels.highlight
    return String(n + 1).padStart(2, '0')
  }

  if (files.length) {
    const cur = tabs[i]
    return (
      <div className="project-video-wrap">
        <div className="project-video">
          {cur === YT ? (
            <YouTube id={youtubeId} />
          ) : (
            // preload="metadata": 재생을 누르기 전에는 영상 전체를 받지 않음
            <video
              ref={videoRef}
              key={cur}
              src={asset(cur)}
              poster={i === 0 ? asset(poster) : undefined}
              controls
              playsInline
              preload="metadata"
              onEnded={() => { if (i < files.length - 1) go(i + 1) }}
              onTimeUpdate={clips ? (e) => setProg(e.currentTarget.currentTime / (e.currentTarget.duration || 1)) : undefined}
            />
          )}
        </div>
        {/* 여러 편: 썸네일 카드 */}
        {clips && !youtubeId && (
          <div className="pv-clips" role="tablist" style={{ '--n': files.length }}>
            {files.map((f, n) => {
              const on = n === i
              return (
                <button key={f} role="tab" aria-selected={on} className={`pv-clip${on ? ' is-on' : ''}`} onClick={() => go(n)}>
                  <span className="pv-clip__thumb">
                    {thumbs[n] && <img src={asset(thumbs[n])} alt="" loading="lazy" />}
                    <span className="pv-clip__state sys-label">{on ? '● NOW PLAYING' : '▶ PLAY'}</span>
                  </span>
                  <span className="pv-clip__info">
                    <span className="pv-clip__n">CLIP {String(n + 1).padStart(2, '0')}</span>
                    <span className="sys-label pv-clip__t">{n + 1} / {files.length} · {mmss(dur[f])}</span>
                  </span>
                  <span className="pv-clip__bar"><i style={{ transform: `scaleX(${on ? prog : 0})` }} /></span>
                </button>
              )
            })}
          </div>
        )}
        {tabs.length > 1 && !(clips && !youtubeId) && (
          <div className="project-video__bar sys-label">
            <div className="project-video__parts" role="tablist">
              {tabs.map((t, n) => (
                <button key={n} role="tab" aria-selected={n === i} className={n === i ? 'is-on' : ''} onClick={() => go(n)}>
                  {tabLabel(t, n)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  if (youtubeId) {
    return <div className="project-video"><YouTube id={youtubeId} /></div>
  }

  // 둘 다 비어 있으면 안내 박스. [내용수정] 영상 미첨부 시 보이는 안내 문구
  return <div className="project-video project-video--empty sys-label">NO_SIGNAL — VIDEO LINK PENDING</div>
}
