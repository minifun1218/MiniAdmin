import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// 国际化组件
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import './assets/global.css'
import 'element-plus/dist/index.css'

const app = createApp(App)

app.use(createPinia())
app.use(ElementPlus, {
  locale: zhCn
})
app.mount('#app')
