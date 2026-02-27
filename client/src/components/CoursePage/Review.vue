<script setup lang="ts">
import { ref } from 'vue'
import { type Review } from '@/service/CourseService'
import { saveReview, deleteReview } from '@/service/ReviewService'
import { AuthService } from '@/service/AuthUsers';
import router from '@/router';


const props = defineProps<{ ReviewArray: Review[], CourseCode: string }>()
const emit = defineEmits(['refresh'])
const newReview = ref<Review>({
    name : "",
    courseCode : props.CourseCode,
    rating : 0,
    comment : ""
})

const showAlert = ref(false)
const submit = async () => {
  if (!AuthService.getInstance().isAuthenticated.value) {
    // User not logged in → redirect to login page
    showAlert.value = true
    //router.push('/login')
    return
  }

  const retVal = await saveReview(newReview.value)
  //mayeb add a succ for adding a review 
  emit("refresh")
}

const delRev = async (review: Review) => {
  await deleteReview(review)
  emit("refresh")
}
</script>

<template>
  <div>
    <div v-if="showAlert" class="alert alert-warning alert-dismissible fade show" role="alert">
    You must be logged in to search courses.
    <router-link to="/login">Log in now</router-link>
    <button @click="showAlert = false" class="btn-close"></button>
</div>

    <h2 class="p-3">Reviews</h2>
    <div class="card p-4 mb-3 bg-light">
      <h3 class="card-title">Add a Review</h3>
      <input v-model.number="newReview.rating" type="number" min="1" max="10" placeholder="Rating (1-10)" class="form-control mb-3" />
      <textarea v-model="newReview.comment" placeholder="Your review" class="form-control mb-3"></textarea>
      <button class="btn btn-primary" @click="submit" >Save Review</button>
    </div>
    <ul class="list-unstyled">
      <li v-for="review in props.ReviewArray" :key="review.name + review.comment">
        <div class="card p-3">
          <div class="d-flex justify-content-between align-items-center">
            <strong>{{ review.name }}</strong>
            <span style="color: gold">⭐ {{ review.rating }}/10</span>
          </div>
      </div>
      <div class="col-8">
        <h4>Reviews</h4>
        <div v-for="review in props.ReviewArray" :key="review.user + review.comment">
          <div class="card p-4 shadow-m rounded-4">
            <div class="d-flex justify-content-between align-items-center">
              <strong>{{ review.user }}</strong>
              <span style="color: gold">⭐ {{ review.rating }}/10</span>
            </div>
            <div class="d-flex justify-content-between align-items-center">
              {{ review.comment }}
              <button class="btn btn-danger" @click="delRev(review)" >Delete</button>
            </div>
          </div>
        </div>
      </div>

      </div>
      
    </div>
  </div>
</template>

<style scoped>

</style>