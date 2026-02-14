<script setup lang="ts">
import { getCourse,CourseWithReviews, Review } from '../service/CourseService'
import Review_Component from '../components/CoursePage/Review.vue'
import CourseNotFound from '../components/CoursePage/CourseNotFound.vue'

import { ref, onMounted } from 'vue'
const props = defineProps<{ courseCode: string }>()

const course = ref<CourseWithReviews | null>(null)

onMounted(async () => {
  course.value = await getCourse(props.courseCode)
})


// if !course then show not found on page

</script>

<template>
     <div v-if="course">
    <h1>{{ course.courseName }}</h1>
    <p><strong>Code:</strong> {{ course.courseCode }}</p>
    <p><strong>Program:</strong> {{ course.program }}</p>
    <p><strong>Pass rate:</strong> {{ course.passRate }}</p>
    <p><strong>Average grade:</strong> {{ course.averageGrade }}</p>
    <Review_Component :ReviewArray="course.reviews"/>
  </div>
  <div v-else>
    <CourseNotFound/>
  </div>
    
</template>

