<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import "./assets/main.css"
import { onMounted } from 'vue'

onMounted(async () => {
  const res = await fetch('http://localhost:4000/health')
  console.log(await res.text())
})

</script>

<template>
  <div class="text-red-900">Start</div>
 </template>
