<script setup lang="ts">
import {type CourseWithReviews } from '@/service/CourseService'

defineProps<{ course: CourseWithReviews }>()

</script>


<template>
    <div v-if="course" class="p-5">
      <div class="row">
          <div class="col">
              <div class="cointainer-flex">
                  <div class="d-flex">
                      <h2>{{ course.courseCode }}</h2>
                      <h2 class="ms-3">{{ course.courseName }}</h2>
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
  
  </style>
  
