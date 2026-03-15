<script lang="ts">
import Navbar from '@/components/Navbar.vue';
import CourseList from '../components/CourseList.vue'

/**
 * HomeView
 * Renders the main course catalog page.
 * Displays the shared navigation and a list of available courses.
 */

export default {
    name: 'HomeView',
    components: { CourseList, Navbar },
}
</script>

<template>
    <div class="bg-light min-vh-100">
      <div class="container pt-5">
        <h2 class="mb-4">Course Catalog</h2>
        <CourseList />
      </div>
    </div>
  </template>
<style scoped>
</style>