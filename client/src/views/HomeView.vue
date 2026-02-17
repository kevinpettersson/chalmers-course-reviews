<script lang="ts">
import Navbar from '@/components/Navbar.vue';
import CourseList from '../components/CourseList.vue'


export default {
    name: 'HomeView',
    components: { CourseList, Navbar },
}
</script>

<template>
    <CourseList/>
</template>

<style scoped>
</style>