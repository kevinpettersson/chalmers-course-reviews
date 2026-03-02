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
    <div class="card h-100 course-card shadow-sm rounded-4" >
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center">
          <h5 class="card-title">{{ course.courseName }}</h5>
          <p class="card-subtitle text-body-secondary"> 
          <i class="bi bi-book"></i>{{ course.courseCode }}</p>
        </div>
        <p class="card-text mb-2">Average grade: {{ course.averageGrade }}</p>
      </div>

    </div>
</template>

<style scoped>
.card:hover{
    transform: scale(1.05);
    box-shadow: 0 10px 20px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.06);
}
.course-card {
  aspect-ratio: 5/2;
}
</style>