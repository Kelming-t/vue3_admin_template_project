import { createApp } from 'vue'
import App from '@/App.vue'
//引入element-plus插件与样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//@ts-ignore忽略当前文件ts类型的检测否则有红色提示（打包失败）
import { zhCn } from 'element-plus/es/locale/index.mjs'

//获取应用实例对象
const app = createApp(App)
//安装element-plus插件
//element-plus插件的国际化配置
app.use(ElementPlus, { locale: zhCn })
//将应用挂载到挂载点上
app.mount('#app')
