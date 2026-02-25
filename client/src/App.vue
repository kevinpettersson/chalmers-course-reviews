<script setup lang="ts">
import Navbar from './components/Navbar.vue';


// App-level script intentionally minimal — routing handled in src/router
</script>

<template>

  <div>
    <Navbar/>
    <router-view :key="$route.fullPath" />
  </div>
</template>

<style scoped></style>
