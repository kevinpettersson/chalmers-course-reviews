<script setup lang="ts">
import {CourseWithReviews } from '../service/CourseService'

const props = defineProps<{ course: CourseWithReviews }>()

</script>

<template>
    <h1>{{ course.courseName }}</h1>
    <p><strong>Code:</strong> {{ course.courseCode }}</p>
    <p><strong>Program:</strong> {{ course.program }}</p>
    <p><strong>Pass rate:</strong> {{ course.passRate }}</p>
    <p><strong>Average grade:</strong> {{ course.averageGrade }}</p>
</template>
