// 홈 상단 포스터 — 'works' 글자를 점선 그리드 칸 안에 잘라 배치하고,
//  사이사이에 소개 문장 · 치수선(A/B/C/D) · 우하단 정보 블록을 넣은 타이포그래피 구성.
//  [내용수정] 문장 = strings.js → hero.title(두 줄) / hero.description / hero.eyebrow, 이름 = profile.name
//  [레이아웃조정] 칸 위치·글자 크기는 src/components/Hero.css (.ph-*)
import { useLanguage } from '../i18n/LanguageContext'
import { strings } from '../i18n/strings'
import { projects } from '../data/projects'
import { Measure, Cross } from './Marks'
import './Hero.css'

export default function Hero({ style }) {
  const { lang } = useLanguage()
  const [line1, line2 = ''] = strings.hero.title[lang].split('\n')
  const last = projects[projects.length - 1]?.index || '01'

  return (
    <section className="hero" style={style}>
      <div className="container">
        <div className="ph">
          {/* 1행: w ··· o */}
          <div className="ph-cell ph-w ph-crop-b">
            <span className="ph-letter">w</span>
            <Measure label="A" dir="v" className="ph-m-right" />
          </div>
          <div className="ph-cell ph-o ph-crop-r">
            <span className="ph-letter">o</span>
            <Measure label="B" dir="v" className="ph-m-out-left ph-m-short" />
          </div>

          {/* 문장 1 */}
          <p className="ph-line ph-line1">
            <Measure label="C" dir="v" className="ph-m-left" />
            {line1}
          </p>

          {/* 2행: r ··· k */}
          <div className="ph-cell ph-r ph-crop-b">
            <span className="ph-letter">r</span>
          </div>
          <Measure label="D" dir="h" className="ph-d" />
          <div className="ph-cell ph-k ph-crop-b">
            <span className="ph-letter">k</span>
            <span className="tri ph-tri" />
          </div>

          {/* 문장 2 */}
          <p className="ph-line ph-line2">{line2}</p>

          {/* 3행: s + 정보 블록 */}
          <div className="ph-cell ph-s ph-crop-b">
            <span className="ph-letter">s</span>
            <Measure label="A" dir="v" className="ph-m-right" />
          </div>

          <div className="ph-info">
            <Cross pos="tl" />
            <span className="tri" />
            <ul className="sys-label ph-info__list">
              <li>{strings.profile.name}</li>
              <li>{strings.hero.eyebrow[lang]}</li>
              <li>Selected Works 01 — {last}</li>
            </ul>
            <p className="ph-info__desc">{strings.hero.description[lang]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
