// About · Contact 공통 인터랙션 (Projects 페이지와 같은 언어)
//  · useReveal  : 스크롤해서 [data-reveal] 요소가 화면에 들어오면 .is-in 을 붙여 등장 애니메이션
//  · useCursorTag : 커서 옆을 따라다니는 이름표 (홈 / Projects 와 같은 스타일)
//  [움직임 스타일] src/components/Interact.css
import { useEffect, useRef } from 'react'
import './Interact.css'

export function useReveal(rootRef) {
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('[data-reveal]') || []
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

// 사용: const [tag, bind] = useCursorTag();  <a {...bind('OPEN ↗')}>  …  {tag}
export function useCursorTag() {
  const ref = useRef(null)
  const bind = (label) => ({
    onPointerMove: (e) => {
      if (e.pointerType === 'touch' || !ref.current) return
      ref.current.textContent = label
      ref.current.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 14}px)`
      ref.current.classList.add('is-on')
    },
    onPointerLeave: () => ref.current?.classList.remove('is-on'),
  })
  const tag = <span className="cur-tag" ref={ref} aria-hidden="true" />
  return [tag, bind]
}

// 글자 하나하나를 span 으로 — hover 시 물결처럼 튀어 오름 (--i = 글자 순서)
export function Letters({ text }) {
  return [...text].map((ch, i) => (
    <span key={i} className="lt" style={{ '--i': i }} aria-hidden="true">{ch}</span>
  ))
}
