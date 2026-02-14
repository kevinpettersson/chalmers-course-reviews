<script setup lang="ts">
</script>

<template>
  <div class="not-found-container">
    <h1>404</h1>
    <h2>Course Not Found</h2>
    <p>Sorry, the course you are looking for does not exist or has been removed.</p>
    <router-link to="/" class="home-link">Go back to Home</router-link>
  </div>
</template>

<style scoped>
.not-found-container {
  text-align: center;
  margin-top: 5em;
  color: #444;
}
h1 {
  font-size: 6em;
  margin-bottom: 0.2em;
  color: #e74c3c;
}
h2 {
  font-size: 2em;
  margin-bottom: 0.5em;
}
.home-link {
  display: inline-block;
  margin-top: 2em;
  padding: 0.7em 2em;
  background: #3498db;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  transition: background 0.2s;
}
.home-link:hover {
  background: #217dbb;
}
</style>