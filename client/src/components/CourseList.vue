<script lang="ts">
import { fetchCourses, getCourse, Course } from '../service/CourseService'
import CourseCard from './CourseCard.vue'
import CourseDescription from './CourseDescription.vue';

export default {
    name: 'CourseList',
    components: { CourseCard, CourseDescription },

    data() {
        return {
            courses: [] as Course[]
        }
    },

    async mounted() {
        await this.loadCourses()
    },

    methods: {
        async loadCourses() {
            try{
                const data = await fetchCourses()
                this.courses = data
            } catch (err) {
                console.log(err)
            }
        },

        async handleGetCourse(code) {
            try {
               // const response = await getCourse(code)
                this.$router.push({ name: 'CourseView', params: { courseCode: code } })
                this.$router.push({ name: "CourseDescription", params: { id: code }})
            } catch (err) {
                console.log(err)
            }
        }
    }
}
</script>

<template>
    <div class="course-list">
        <CourseCard
            v-for="course in courses"
            :key="course.courseCode"
            :course="course" 
            @click="handleGetCourse(course.courseCode)"
        /> 
    </div>
</template>

<style scoped>
.course-list {
  padding: 6em;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 600px;
  margin: 0 auto;
}
</style>