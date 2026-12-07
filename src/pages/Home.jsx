import Hero from '../components/Hero'
import { blockStyle } from '../utils/layout'

// Home — 마우스에 반응하는 타이포그래피 포스터 한 장.
//  프로젝트는 목록으로 펼치지 않고 포스터 글자 칸(o · k · s)에 숨겨 둠 → src/components/Hero.jsx
//  [순서·여백] 아래 BLOCKS (항목 설명은 src/utils/layout.js)
const BLOCKS = {
  hero: { order: 1, minHeight: 0, padTop: 4, padBottom: 5 },
}

export default function Home() {
  return (
    <div className="page-blocks">
      <Hero style={blockStyle(BLOCKS.hero)} />
    </div>
  )
}
