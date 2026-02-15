<script lang="ts">
import { defineComponent } from 'vue'
import { getCourse, type CourseWithReviews } from '../service/CourseService'
import { useRoute } from 'vue-router'
//not using this class
export default {
  props: ['id'],
  data() {
    return {
      course: null as CourseWithReviews | null
    }
  },
  async mounted() {
        await this.loadCourse()
    },
  methods: {
    async loadCourse() {
      try {
        this.course = await getCourse(this.id)
      } catch (err) {
        console.log(err)
      }
    }
  }
}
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
            <!--Reviews -->
        <div class="col">
            <div class="cointainer-flex box"></div>
            <div class="header">
                <h3> Reviews </h3>
                <h3> Average Rating {{ course.avgRating }}</h3>
            </div>
            <p> {{ course.reviews }}</p>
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
  max-width: 1000px;
  margin: 0 auto;
}

.row {
    display: flex;
    gap: 2em;
    flex-wrap: wrap;  
    
}

.col {
    flex: 1;        
}

</style>
