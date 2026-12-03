import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')

window.addEventListener(
  'load',
  () => {
    const fonts = document.createElement('link')
    fonts.rel = 'stylesheet'
    fonts.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700;800&display=swap'
    document.head.append(fonts)
  },
  { once: true },
)
