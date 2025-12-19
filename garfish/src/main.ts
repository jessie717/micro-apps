import { createApp, type Component } from 'vue'
import App from './App.vue'
import router from './router'
import './index.css'

function bootstrap(RootComponent: Component) {
  console.log('BASE_URL :>> ', import.meta.env.BASE_URL)
  const app = createApp(RootComponent)
  app.use(router)
  app.mount('#app')
}

bootstrap(App)
