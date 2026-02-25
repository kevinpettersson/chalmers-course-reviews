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
    <div class="card p-3 mb-2">
      <div class="card-body">
        <h2 class="card-title">{{ course.courseName }}</h2>
        <h5 class="card-subtitle text-body-secondary">{{ course.courseCode }}</h5>
        <p class="card-text">Average grade: {{ course.averageGrade }}</p>
      </div>

    </div>
</template>

<style>
.card:hover{
    transform: scale(1.05);
    box-shadow: 0 10px 20px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.06);
}
</style>