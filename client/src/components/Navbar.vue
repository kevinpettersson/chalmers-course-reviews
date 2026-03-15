<script lang="ts">

import type { Course } from '@/model/course.model';
import {getCourseByName } from '../service/CourseService'
import router from '@/router';

import { onBeforeRouteUpdate } from "vue-router";



export default {
    name: 'Navbar',

  data() {
    return {
      searchQuery: '',
      courses: [] as Course[],
      isSearching: false,
      showResults: false
    }
  },
  methods:{
    
    async handleSearch(event: Event) {  
      
      event.preventDefault()
      if (!this.searchQuery.trim()) {
        return
      }
      
      this.isSearching = true
     // this.error = ''
      
      try {
        const courseList = await getCourseByName(this.searchQuery)

        if(courseList){
          this.courses = courseList
          this.showResults = true
        }
        
      } catch (err) {
        console.error('Search failed:', err)
        //this.error = 'Failed to search courses'
      } finally {
        this.searchQuery = ""
        this.showResults = true 
      }
    },

    closeResults() {
      this.isSearching = false 
      this.showResults = false
    },
    selectCourse(courseCode: string) {
      router.push(`/course/${courseCode}`)
      this.isSearching = false
    
      this.showResults = false
    },
    
    
  },
  beforeRouteUpdate(to) {
    this.selectCourse(to.params.courseCode as string)
  }
  
}
</script>


<template>

    <nav class="navbar border-bottom">
      <div class="container-fluid">
           <!-- <a href="index.html" class="navbar-brand">Project Group 4</a>-->
          <router-link to="/" class="navbar-brand mb-0 h1">
            Home
          </router-link>

        <form class="d-flex" role="search" @submit="handleSearch">
          <input 
            v-model="searchQuery"
            class="form-control me-2" 
            type="search" 
            placeholder="Search" 
            aria-label="Search"
            :disabled="isSearching"
          />
          <button 
            class="btn btn-outline-primary" 
            type="submit"
            :disabled="isSearching"
          >
          {{ isSearching ? 'Searching...' : 'Search' }}
          </button>
        </form>

       <!-- Search Results Dropdown -->
        <div 
          v-if="showResults" 
          class="search-results position-absolute bg-white border rounded shadow-sm"
          style="top: 100%; left: 0; right: 0; min-width: 300px; z-index: 1000;">
          <div v-if="courses.length === 0" class="p-3 text-muted">
            No courses found
          </div>
          
          <ul v-else class="list-group list-group-flush">
            <li 
              v-for="course in courses" 
              :key="course.courseCode"
              class="list-group-item list-group-item-action cursor-pointer"
              @click="selectCourse(course.courseCode)"
            >
              <strong>{{ course.courseCode }}</strong> - {{ course.courseName }}
            </li>
          </ul>
          
          <button 
            @click="closeResults" 
            class="btn btn-sm btn-link w-100 text-center"
          >
            Close
          </button>
        </div>
        <div class="d-flex">
          <router-link to="/login" class="btn btn-outline-primary">
            Login
          </router-link>
        </div>
      </div>
    </nav>
</template>

<style scoped>
</style>