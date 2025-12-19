<script setup lang="ts"></script>

<template>
  <div class="h-full flex flex-col justify-center items-center gap-4">
    <div class="text-2xl">Garfish apps</div>
    <div class="w-1/2 h-2/3 bg-amber-200">
      <router-link to="/" active-class="text-red-500">Home</router-link> |
      <router-link to="/sub" active-class="text-red-500">About</router-link> |
      <router-link to="/react-app" active-class="text-red-500">ReactApp</router-link>

      <router-view />
    </div>
  </div>
</template>

<style scoped></style>
