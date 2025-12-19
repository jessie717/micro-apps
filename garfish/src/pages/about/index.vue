<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import Garfish, { type interfaces } from 'garfish'

let app: interfaces.App | null = null

onMounted(async () => {
  console.log('sub mounted')
  if (!app) {
    app = await Garfish.loadApp('garfish-sub', {
      basename: process.env.NODE_ENV === 'production' ? '/garfish/sub' : '/sub',
      entry:
        process.env.NODE_ENV === 'production'
          ? '/garfish-sub/index.html'
          : '//localhost:5002',
      domGetter: '#container',
      sandbox: false,
      props: {
        msg: 'hello from main app about page',
      },
    })
    console.log('app :>> ', app?.appInfo)
  }

  if (app) {
    app.mounted ? app.show() : await app.mount()
  }
})

onUnmounted(() => {
  console.log('sub unmounted')
  if (app) {
    app.unmount()
  }
})
</script>
<template>
  <div class="w-full h-full flex flex-col justify-center items-center gap-6">
    <span class="text-2xl">主应用 --- about页</span>
    <div id="container" class="w-2/3 h-2/3 bg-emerald-300"></div>
  </div>
</template>
<style scoped></style>
