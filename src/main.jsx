import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './i18n/LanguageContext'
import { ThemeProvider } from './theme/ThemeContext'
// 글꼴 — 모두 사이트에 포함 (외부 구글 폰트 서버를 거치지 않음)
//  [폰트변경] 여기 import 와 src/styles/tokens.css 의 --font-display / --font-body / --font-mono 를 함께 수정
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'   // 한글·본문
import '@fontsource/space-grotesk/400.css'   // 영문 제목
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/ibm-plex-mono/400.css'   // 라벨(고정폭)
import '@fontsource/ibm-plex-mono/500.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </HashRouter>
  </React.StrictMode>
)
