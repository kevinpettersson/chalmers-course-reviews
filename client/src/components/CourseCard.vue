<script lang="ts">
import { type Course } from '@/service/CourseService'

export default {
  name: 'CourseCard',
  props: {
    course: { type: Object as () => Course, required: true }
  }
}
</script>

<template>
    <div class="course-card">
        <h2>{{ course.courseName }}</h2>
        <p>Course code: {{ course.courseCode }}</p>
        <p>Average grade: {{ course.averageGrade }}</p>
    </div>
</template>

<style scoped>
.course-card {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: 0.2s;
  cursor: pointer;
}

.course-card:hover {
    background-color: #edececef;
    transform: translateY(-2px); 
}
</style>