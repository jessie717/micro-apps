<script setup lang="ts"></script>

<template>
  <div class="w-full h-full flex flex-col items-center justify-center gap-4">
    <span class="text-2xl">sub app</span>
    <div class="w-1/2 h-2/3 bg-cyan-200">
      <div class="flex items-center gap-2">
        <router-link to="/" active-class="text-red-500 underline"
          >Index</router-link
        >
        <router-link to="/test" active-class="text-red-500 underline"
          >Test</router-link
        >
        <router-link to="/about" active-class="text-red-500 underline"
          >About</router-link
        >
      </div>

      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
