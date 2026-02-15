<script setup lang="ts">
import { getCourse,CourseWithReviews } from '../service/CourseService'
import Review_Component from '../components/CoursePage/Review.vue'
import Description from '../components/CoursePage/Description.vue';  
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
    <Description :course="course"/>
    <Review_Component :ReviewArray="course.reviews"/>
  </div>
  <div v-else>
    <CourseNotFound/>
  </div>
    
</template>

