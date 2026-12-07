// 상세 페이지 영상 칸 — 사이트에 올린 영상 파일(mp4) 또는 유튜브를 재생.
//  [미디어첨부] 값은 이 파일이 아니라 src/data/projects.js 의 video 에 입력:
//     video: { src: '/assets/.../파일.mp4', poster: '...' }        → 영상 파일 1개
//     video: { src: ['/…/1.mp4', '/…/2.mp4'], poster: '...' }     → 여러 개: 01 / 02 버튼으로 전환, 끝나면 다음 영상 자동 재생
//     video: { youtubeId: '11자리ID' }                             → 유튜브 임베드
//     src 와 youtubeId 를 함께 넣으면 영상 파일(하이라이트) + 유튜브(전체 버전)를 버튼으로 전환
//  [레이아웃조정] 플레이어 비율(16:9)·테두리는 src/components/ProjectVideo.css → .project-video
import { useRef, useState } from 'react'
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

export default function ProjectVideo({ youtubeId, src, poster, labels = { highlight: 'HIGHLIGHT', full: 'FULL VERSION — YOUTUBE' } }) {
  const files = Array.isArray(src) ? src : src ? [src] : []
  // 탭: 영상 파일들 (+ 유튜브 전체 버전)
  const tabs = [...files, ...(files.length && youtubeId ? [YT] : [])]
  const [i, setI] = useState(0)
  const videoRef = useRef(null)

  const go = (n) => {
    setI(n)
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
            />
          )}
        </div>
        {tabs.length > 1 && (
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
