<script>
    export default {
        data() {
            return {
                courses: []
            }
        },

        async mounted() {
            await this.fetchCourses()
        },

        methods: {
            async fetchCourses() {
                try{
                    const response = await fetch(`http://localhost:8080/course/all`)
                    const data = await response.json()
                    this.courses = data
                } catch (err) {
                    console.log(err)
                }

            },

            async getCourse(code) {
                try {
                    const response = await fetch(`http://localhost:8080/course/${code}`)
                    const data = response.json
                    console.log(data)
                } catch (err) {
                    console.log(err)
                }
            }
        }
    }
</script>

<template>
    <div class="course-list">
        <div 
            v-for="course in courses"
            :key="course.courseCode"
            class="course-card" 
            @click="getCourse(course.courseCode)"
        > 
            <h2>{{ course.courseName }}</h2>
            <p>{{ course.courseCode }}</p>
            <p>Average grade: {{ course.averageGrade }}</p>
        </div>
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

.course-card {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  transition: 0.2s;
  cursor: pointer;
}

.course-card:hover {
    background-color: #edececef;
    transform: translateY(-2px); 
}

</style>