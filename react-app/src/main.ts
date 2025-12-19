import { createApp, type Component } from 'vue'
import { vueBridge } from '@garfish/bridge-vue-v3'
import App from './App.vue'
// import router from './router'

// const app = createApp(App)
// app.use(router)
// app.mount('#app')

function bootstrap(RootComponent: Component) {
  console.log('react BASE_URL :------------>> ', import.meta.env.BASE_URL)
  const app = createApp(RootComponent)
  //   const router = createRouterWithBase(import.meta.env.BASE_URL)
  //   app.use(router)
  app.mount('#app')
}

export const provider = vueBridge({
  rootComponent: App,
  handleInstance: (vueInstance, { basename, props }) => {
    console.log('basename :>> ', basename)
    console.log('props :>> ', props)
    // vueInstance.use(createRouterWithBase(basename))
  },
})

if (!window.__GARFISH__) {
  bootstrap(App)
}
