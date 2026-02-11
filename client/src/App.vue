<script setup lang="ts">

import { ref, computed, type Component } from 'vue'
//import Home from './Home.vue'
import Login from './router/Components/login.vue'
import Register from './router/Components/register.vue'
//import NotFound from './NotFound.vue'


const routes = {
  // '/': Home,
  "/login": Login,
  "/register": Register
}

const currentPath = ref<string>(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})




</script>

<template>
  <a href="#/">Home</a> |
  <a href="#/about">About</a> |
  <a href="#/non-existent-path">Broken Link</a>
  <!-- <component :is="currentView" /> -->
</template>

<style scoped></style>
