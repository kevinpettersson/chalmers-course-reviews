<script setup lang="ts">
import { getCourse} from '@/service/CourseService'
import Review_Component from '../components/CoursePage/Review.vue'
import Description from '../components/CoursePage/Description.vue';  
import CourseNotFound from '../components/CoursePage/CourseNotFound.vue'

import { ref, onMounted } from 'vue'
import type { CourseWithReviews } from '@/model/course.model';

/**
 * CourseView
 * Loads and renders a single course page by course code.
 * Shows loading state, course description/reviews, or a not-found fallback.
 */

const props = defineProps<{ courseCode: string }>()

const course = ref<CourseWithReviews | null>(null)
const loading = ref(true)
onMounted(async () => {
  course.value = await getCourse(props.courseCode)
  loading.value = false
})
const handleRefresh = async () => {
  const temp = await getCourse(props.courseCode)
  if (course.value && temp?.reviews) {
    course.value.reviews = temp?.reviews
  }
  
}


// if !course then show not found on page

</script>

<template>
  <div v-if="loading">
    <p>Loading...</p>
  </div>
     <div v-else-if="course" class="bg-light min-vh-100">
      <div class="container pt-4" style="max-width: 1250px;">
        <div class="row">
          <div class="col"><Description :course="course"/></div>
        </div>
        <div class="row pt-4">
          <Review_Component :ReviewArray="course.reviews" :CourseCode="props.courseCode" @refresh="handleRefresh" />
        </div>
      </div>
      <div >
      </div>
  </div>
  <div v-else>
    <CourseNotFound/>
  </div>
    
</template>
<style scoped>

.layout {
  display: flex;
  gap: 3em;
}
/*d-flex justify-content-between align-items-center */
</style>

