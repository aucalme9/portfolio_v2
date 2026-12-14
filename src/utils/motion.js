// 움직임 공용 — '동작 줄이기' 설정 여부 + 글자 스프링 한 단계 (홈 포스터 / Projects 큰 제목이 같이 씀)

export const reduced =
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// 목표점(tx, ty)으로 스프링 한 단계 이동 → 속도에 따른 기울기(skewX, 도) 반환
//  m: { stiffness, damping, skew, maxSkew, amount }
export function springStep(st, tx, ty, m) {
  st.vx = (st.vx + (tx - st.x) * m.stiffness) * m.damping
  st.vy = (st.vy + (ty - st.y) * m.stiffness) * m.damping
  st.x += st.vx
  st.y += st.vy
  const max = m.maxSkew * m.amount
  return Math.max(-max, Math.min(max, -st.vx * m.skew * m.amount))
}
