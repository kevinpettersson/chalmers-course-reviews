<script setup lang="ts">
// App-level script intentionally minimal — routing handled in src/router
</script>

<template>
  <div>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/register">Register</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style scoped></style>
