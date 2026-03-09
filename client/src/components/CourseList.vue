<script lang="ts">
import { fetchCourses, getCourse, type Course } from '../service/CourseService'
import CourseCard from './CourseCard.vue'
import CourseDescription from './CourseDescription.vue';


export default {
    name: 'CourseList',
    components: { CourseCard },

    data() {
        return {
            courses: [] as Course[] | null,
            currentPage: 1,
            coursesPerPage: 9
        }
    },

    async mounted() {
        await this.loadCourses()
    },

    computed: {
            paginatedCourse() {
              const start = (this.currentPage - 1) * this.coursesPerPage
              const end = start + this.coursesPerPage
              return (this.courses ?? []).slice(start, end)
            }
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

        async handleGetCourse(code : string) {
            try {
               // const response = await getCourse(code)
                this.$router.push({ name: 'CourseView', params: { courseCode: code } })
            } catch (err) {
                console.log(err)
            }
        },
    }
}
</script>

<template>
    <div class="container py-1" style="max-width: 1200px;">
      <div class="row g-4 justify-content-center">
        <div
          v-for="course in paginatedCourse" :key="course.courseCode" class="col-12 col-md-6 col-lg-4">
          <CourseCard
            :course="course"
            @click="handleGetCourse(course.courseCode)"
          />
        </div>
      </div>

      <vue-awesome-paginate
          :total-items="(courses ?? []).length"
          :items-per-page="coursesPerPage"
          :max-pages-shown="5"
          v-model="currentPage"
        />
    </div>
  </template>

<style>
/*
      <div class="d-flex flex-column gap-1 align-items-center mt-3">
    <CourseCard
      v-for="course in courses"
      :key="course.courseCode"
      :course="course"
      @click="handleGetCourse(course.courseCode)"
      style="width: 40em"
    />
  </div>
*/
</style>