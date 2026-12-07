// 상세 페이지 영상 칸 — 사이트에 올린 영상 파일(mp4) 또는 유튜브를 재생.
//  [미디어첨부] 값은 이 파일이 아니라 src/data/projects.js 의 video 에 입력:
//     video: { src: '/assets/.../파일.mp4', poster: '...' }        → 영상 파일 1개
//     video: { src: ['/…/1.mp4', '/…/2.mp4'], poster: '...' }     → 여러 개: 01 / 02 버튼으로 전환, 끝나면 다음 영상 자동 재생
//     video: { youtubeId: '11자리ID' }                             → 유튜브 임베드
//     src 와 youtubeId 를 함께 넣으면 영상 파일을 재생하고, 아래에 '전체 영상 (YouTube)' 링크를 표시
//  [레이아웃조정] 플레이어 비율(16:9)·테두리는 src/components/ProjectVideo.css → .project-video
import { useRef, useState } from 'react'
import { asset } from '../utils/asset'
import './ProjectVideo.css'

export default function ProjectVideo({ youtubeId, src, poster, fullLabel = 'FULL VIDEO — YOUTUBE' }) {
  const list = Array.isArray(src) ? src : src ? [src] : []
  const [i, setI] = useState(0)
  const videoRef = useRef(null)

  // 버튼으로 바꾸거나 한 편이 끝나 다음으로 넘어갈 때 바로 이어서 재생
  const go = (n) => {
    setI(n)
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}))
  }

  if (list.length) {
    return (
      <div className="project-video-wrap">
        <div className="project-video">
          {/* preload="metadata": 재생을 누르기 전에는 영상 전체를 받지 않음 */}
          <video
            ref={videoRef}
            key={list[i]}
            src={asset(list[i])}
            poster={i === 0 ? asset(poster) : undefined}
            controls
            playsInline
            preload="metadata"
            onEnded={() => { if (i < list.length - 1) go(i + 1) }}
          />
        </div>
        {(list.length > 1 || youtubeId) && (
          <div className="project-video__bar sys-label">
            {list.length > 1 && (
              <div className="project-video__parts" role="tablist">
                {list.map((_, n) => (
                  <button key={n} role="tab" aria-selected={n === i} className={n === i ? 'is-on' : ''} onClick={() => go(n)}>
                    {String(n + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
            {youtubeId && (
              <a className="project-video__full" href={`https://youtu.be/${youtubeId}`} target="_blank" rel="noopener noreferrer">
                {fullLabel} ↗
              </a>
            )}
          </div>
        )}
      </div>
    )
  }

  if (youtubeId) {
    return (
      <div className="project-video">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title="Project video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  // 둘 다 비어 있으면 안내 박스. [내용수정] 영상 미첨부 시 보이는 안내 문구
  return <div className="project-video project-video--empty sys-label">NO_SIGNAL — VIDEO LINK PENDING</div>
}
