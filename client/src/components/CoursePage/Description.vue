<script setup lang="ts">
import {type CourseWithReviews } from '@/service/CourseService'

defineProps<{ course: CourseWithReviews }>()

</script>


<template>
  <div v-if="course" class="container card shadow-sm rounded-4 p-4">
    <div class="card-body">

      <div class="d-flex justify-content-between align-items-center mb-2">
        <h3 class="fw-bold mb-1">{{ course.courseName }}</h3>
        <h4 class="card-subtitle text-body-secondary mb-1">{{ course.program }}</h4>
      </div>
      
      <!-- Top row: avgRating on left, courseCode on right -->
      <div class="d-flex ">
        <h4 class="card-subtitle text-body-secondary mb-0">{{ course.courseCode }}</h4>
      </div>

      <!-- Pass rate and program side by side -->
      <div class="mt-3 d-flex justify-content-between border-top pt-2">
        <p class="mt-3">Pass rate: {{ course.passRate }}</p>
        <p class="mt-3">Average grade: {{ course.averageGrade }}</p>
        <p class="mt-3">Average Rating: {{ course.avgRating }}</p>
      </div>
    </div>
  </div>
</template>
  <style scoped>
  
  </style>
  
