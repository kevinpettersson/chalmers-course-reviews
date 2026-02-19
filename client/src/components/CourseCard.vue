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
    <div class="card border-secondary mb-2">
      <div class="card-body">
        <h2 class="card-title">{{ course.courseName }}</h2>
        <h5 class="card-subtitle text-body-secondary">{{ course.courseCode }}</h5>
        <p class="card-text">Average grade: {{ course.averageGrade }}</p>
      </div>

    </div>
</template>

<style>
.card{
    border-radius: 4px;
    background: #fff;
    transition: .3s transform cubic-bezier(.155,1.105,.295,1.12),.3s box-shadow,.3s -webkit-transform cubic-bezier(.155,1.105,.295,1.12);
    padding: 14px 80px 18px 36px;
    cursor: pointer;
}

.card:hover{
    transform: scale(1.05);
    box-shadow: 0 10px 20px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.06);
}

</style>