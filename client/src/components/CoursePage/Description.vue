<script setup lang="ts">
import {type CourseWithReviews } from '@/service/CourseService'

defineProps<{ course: CourseWithReviews }>()

</script>


<template>
    <div v-if="course" class="container card shadow-sm rounded-4 p-4">
      <div class="card-body">
          <div class="row">
                <div class="d-flex justify-content-between align-items-center px-4">
                    <h5 class="card-subtitle text-body-secondary">{{ course.courseCode }}</h5>
                    <h3 class="fw-bold" style="color:blue;">{{ course.avgRating }} 4.5</h3>
                </div>
            <div class="row">
                <div class="d-flex justify-content-between align-items-center">
                    <h3>{{ course.courseName }}</h3>
                    <p class="small">Average Rating</p>                        
                </div> 
            </div>   
            <div class="row">
                <div class="col-6"><h6>Pass rate: {{ course.passRate }}</h6></div>
                <div class="col-6"><h6 class="card-subtitle text-body-secondary">Computer Science/test: {{ course.program }}</h6></div>
            </div>
                <h6>Average grade: {{ course.averageGrade }}</h6>
          </div>
      </div>
    </div>
  </template>
  <style scoped>
  
  </style>
  
