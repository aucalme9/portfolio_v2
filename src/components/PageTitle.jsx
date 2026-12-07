// 페이지 상단 큰 제목 — 대형 소문자 단어를 아래 점선에 걸쳐 잘라 보여줌 (레퍼런스 포스터 방식)
//  word  : 표시할 단어 (예: 'projects')
//  count : 단어 옆 작은 숫자 (예: '(03)') — 생략 가능
//  note  : 아래 점선 밑 좌/우 작은 설명 [왼쪽, 오른쪽]
//  스타일: src/styles/editorial.css → .ptitle
import { Measure } from './Marks'

export default function PageTitle({ word, count, label, note = [] }) {
  return (
    <header className="ptitle">
      <div className="ptitle__row">
        <div className="ptitle__clip">
          <h1 className="ptitle__word">{word}</h1>
        </div>
        <div className="ptitle__aside">
          {count && <span className="ptitle__count">{count}</span>}
          {label && <span className="sys-label">{label}</span>}
        </div>
      </div>
      <Measure label="A" dir="v" />
      {note.length > 0 && (
        <div className="ptitle__note sys-label">
          <span>{note[0]}</span>
          <span>{note[1]}</span>
        </div>
      )}
    </header>
  )
}
