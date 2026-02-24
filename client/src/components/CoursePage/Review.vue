<script setup lang="ts">
import { ref } from 'vue'
import { type Review } from '@/service/CourseService'
import { saveReview, deleteReview } from '@/service/ReviewService'
import { AuthService } from '@/service/AuthUsers';
import router from '@/router';


const props = defineProps<{ ReviewArray: Review[], CourseCode: string }>()
const emit = defineEmits(['refresh'])
const newReview = ref<Review>({
   user : "",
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

    <h2>Reviews</h2>
    <div class="review-form-card">
      <h3>Add a Review</h3>
      <input v-model.number="newReview.rating" type="number" min="1" max="10" placeholder="Rating (1-10)" class="review-input" />
      <textarea v-model="newReview.comment" placeholder="Your review" class="review-textarea"></textarea>
      <button @click="submit" class="review-submit-btn">Save Review</button>
    </div>
    <ul class="review-list">
      <li v-for="review in props.ReviewArray" :key="review.user + review.comment">
        <div class="review-card">
          <div class="review-header">
            <strong>{{ review.user }}</strong>
            <span class="review-rating">⭐ {{ review.rating }}/10</span>
          </div>
          <div class="review-comment">
            {{ review.comment }}
            <button @click="delRev(review)" >Delete</button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.review-form-card {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  max-width: 400px;
}
.review-input, .review-textarea {
  display: block;
  width: 100%;
  margin-bottom: 12px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1em;
}
.review-textarea {
  min-height: 60px;
  resize: vertical;
}
.review-submit-btn {
  background: #007bff;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}
.review-submit-btn:hover {
  background: #0056b3;
}
.review-list {
  list-style: none;
  padding: 0;
}
.review-card {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  padding: 16px 20px;
  margin-bottom: 18px;
  transition: box-shadow 0.2s;
}
.review-card:hover {
  box-shadow: 0 4px 16px rgba(0,0,0,0.10);
}
.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.review-rating {
  color: #f39c12;
  font-weight: bold;
}
.review-comment {
  display: flex;
  justify-content: space-between;
  color: #333;
  margin-top: 4px;
  font-size: 1em;
}

</style>