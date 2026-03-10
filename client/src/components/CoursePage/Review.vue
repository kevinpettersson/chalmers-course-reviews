<script setup lang="ts">
import { ref } from 'vue'
import { type Review } from '@/service/CourseService'
import { saveReview, deleteReview } from '@/service/ReviewService'
import { AuthService } from '@/service/AuthUsers';
import type { an } from 'vue-router/dist/index-Cu9B0wDz.mjs';



const props = defineProps<{ ReviewArray: Review[], CourseCode: string }>()
const emit = defineEmits(['refresh'])
const newReview = ref<Review>({
  userId: "",
  name: "",
  courseCode: props.CourseCode,
  rating: 0,
  comment: ""
})

const auth = AuthService.getInstance()

const loginAlert = ref(false)
const failAlert = ref(false)

const submit = async () => {
  if (!auth.isAuthenticated.value) {
    // User not logged in → redirect to login page
    loginAlert.value = true
    //router.push('/login')
    return
  } 


  const saveResponse = await saveReview(newReview.value)
  emit("refresh")

}

const delRev = async (review: Review) => {
  await deleteReview(review)
  emit("refresh")
}
</script>

<template>
  <div>
    <div v-if="loginAlert" class="alert alert-warning alert-dismissible fade show" role="alert">
      You must be logged in to add a review.
      <router-link to="/login">Log in now</router-link>
      <button @click="loginAlert = false" class="btn-close"></button>
    </div>

    <div v-if="failAlert" class="alert alert-warning alert-dismissible fade show" role="alert">
      Error adding a review.
      <button @click="failAlert = false" class="btn-close"></button>
    </div>





    <div class="container">
      <div class="row">
        <div class="col-4">
          <div class="card p-4 shadow-m rounded-4">
            <h4 class="card-title">Add a Review</h4>
            <input v-model.number="newReview.rating" type="number" min="1" max="10" placeholder="Rating (1-10)"
              class="form-control mb-3" />
            <textarea v-model="newReview.comment" placeholder="Your review" class="form-control mb-3"></textarea>
            <button class="btn btn-primary" @click="submit">Save Review</button>
          </div>
        </div>
        <div class="col-8">
          <h4>Reviews</h4>
          <div v-for="review in props.ReviewArray" :key="review.name + review.comment">
            <div class="card p-4 shadow-m rounded-4">
              <div class="d-flex justify-content-between align-items-center">
                <strong>{{ review.name }}</strong>
                <span style="color: gold">⭐ {{ review.rating }}/10</span>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                {{ review.comment }}
          
                <div v-if="review.userId === auth.id.value">
                  <button class="btn btn-danger" @click="delRev(review)">Delete</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<style scoped></style>