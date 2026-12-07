// ═══════════════════════════════════════════════════════════════════════════
//  도면/포스터 느낌의 장식 표기 모음 — 스타일은 src/styles/editorial.css
//   <Guides />            화면 뒤에 깔리는 점선 그리드 (App.jsx 에서 한 번만)
//   <Cross />             십자(+) 기준점. 부모가 position:relative 일 때 모서리에 배치
//   <Measure label="A" /> 치수선 (양끝 눈금 + 가운데 알파벳). dir="v"(세로) / "h"(가로)
//   <Fig n="01">캡션</Fig> 'FIG.01 — 캡션' 형식의 작은 그림 번호
//  모두 장식용이라 화면낭독기에서는 숨김(aria-hidden).
// ═══════════════════════════════════════════════════════════════════════════

// [레이아웃조정] 점선 세로줄 개수는 editorial.css → .guides__inner 의 grid-template-columns
export function Guides() {
  return (
    <div className="guides" aria-hidden="true">
      <div className="container guides__inner">
        {Array.from({ length: 6 }, (_, i) => <span key={i} />)}
      </div>
    </div>
  )
}

// pos: 'tl' | 'tr' | 'bl' | 'br' (모서리) — 생략하면 인라인
export function Cross({ pos, className = '' }) {
  return <span className={`cross${pos ? ` cross--${pos}` : ''} ${className}`} aria-hidden="true" />
}

// dir: 'v' 세로 / 'h' 가로. 길이·위치는 className 또는 style 로 지정
export function Measure({ label, dir = 'v', className = '', style }) {
  return (
    <span className={`measure measure--${dir} ${className}`} style={style} aria-hidden="true">
      <span className="measure__label">{label}</span>
    </span>
  )
}

export function Fig({ n, children, className = '' }) {
  return (
    <span className={`fig sys-label ${className}`}>
      <span className="fig__n">FIG.{n}</span>
      {children && <span className="fig__text">— {children}</span>}
    </span>
  )
}
