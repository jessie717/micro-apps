<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import Garfish, { type interfaces } from 'garfish'

let app: interfaces.App | null = null

onMounted(async () => {
  if (!app) {
    app = await Garfish.loadApp('react-app', {
      basename:
        process.env.NODE_ENV === 'production'
          ? '/garfish/react-app'
          : '/react-app',
      entry:
        process.env.NODE_ENV === 'production'
          ? '/react-app/index.html'
          : '//localhost:5003',
      domGetter: '#container',
      sandbox: false,
      props: {
        msg: 'hello from main app react app page',
      },
    })
  }

  if (app) {
    app.mounted ? app.show() : await app.mount()
  }
})

onUnmounted(() => {
  if (app) {
    app.unmount()
  }
})
</script>
<template>
  <div class="w-full h-full flex flex-col justify-center items-center gap-6">
    <span class="text-2xl">主应用 --- react app 页</span>
    <div id="container" class="w-2/3 h-2/3 bg-fuchsia-300"></div>
  </div>
</template>
<style scoped></style>
