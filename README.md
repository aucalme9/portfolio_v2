# portfolio_v2 — Selected Works

외주 · 수상 · 졸업전시 3개 작업만 담은 축약판 포트폴리오.
(전체 버전: https://github.com/aucalme9/aucalme9)

- 배포 주소: https://aucalme9.github.io/portfolio_v2/
- `main` 브랜치에 push 하면 GitHub Actions 가 자동으로 빌드·배포합니다 (`.github/workflows/deploy.yml`).

## 로컬 실행
```bash
npm install
npm run dev   # http://localhost:5173/portfolio_v2/
```

## 어디를 고치나
| 바꾸고 싶은 것 | 파일 |
|---|---|
| 프로젝트 내용·이미지·영상 | `src/data/projects.js` |
| 화면 문구 (메뉴, 소개, 라벨) | `src/i18n/strings.js` |
| 색 · 글자 크기 · 간격 (라이트/다크) | `src/styles/tokens.css` |

## 이미지 / 영상 넣는 위치
`public/assets/projects/<outsourcing | award | graduation>/{cover|process|result}/`
영상 파일은 100MB 이하 (GitHub 파일 한도).
