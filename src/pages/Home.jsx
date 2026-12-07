import Hero from '../components/Hero'

// Home — 마우스에 반응하는 타이포그래피 포스터 한 장.
//  프로젝트는 목록으로 펼치지 않고 포스터 글자 칸(o · k · s)에 숨겨 둠 → src/components/Hero.jsx
//  [여백조정] 포스터 위·아래 여백(rem) — HERO_PAD
const HERO_PAD = { paddingTop: '4rem', paddingBottom: '5rem' }

export default function Home() {
  return (
    <div className="page-blocks">
      <Hero style={HERO_PAD} />
    </div>
  )
}
