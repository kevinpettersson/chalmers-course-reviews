<script setup lang="ts">
import {type CourseWithReviews } from '@/service/CourseService'

defineProps<{ course: CourseWithReviews }>()

</script>


<template>
    <div v-if="course" class="course-description">
      <div class="row">
          <div class="col">
              <div class="cointainer-flex">
                  <div class="header">
                      <h2>{{ course.courseCode }}</h2>
                      <h2>{{ course.courseName }}</h2>
                  </div>
                  <p>Program: {{ course.program }}</p>
                  <p>Pass rate: {{ course.passRate }}</p>
                  <p>Average grade: {{ course.averageGrade }}</p>
              </div>
          </div>
      </div>
    </div>
  </template>
  <style scoped>
  .header {
      display: flex;
      gap: 2em;
  }
  .course-description {
    padding: 3em;
    max-width: 800px;
  }
  
  </style>
  
