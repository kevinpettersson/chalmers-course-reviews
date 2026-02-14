<script setup lang="ts">
import { Review } from '../service/CourseService'

const props = defineProps<{ ReviewArray: Review[] }>()

</script>

<template>
   <div>
    <p> reviews </p>
    <ul>
      <li v-for="review in props.ReviewArray" :key="review.id">
        {{ review.comment }}
      </li>
    </ul>
  </div>
</template>
