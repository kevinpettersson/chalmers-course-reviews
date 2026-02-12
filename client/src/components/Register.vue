<script>
import { UserService } from '../service/UserService';
import { ResponseType } from '../service/UserService';

export default {
  props: ['initial'],
  emits: ['change'],

  /* state */
  data() {
    return {
      registeredStatus: false, 
      name: '',
      email: '',
      password: '',
    }
  },
  /* behaviour */
  methods: {
    async signUp() {
      const userService = UserService.getUserServiceInstance()
      const resp = await userService.Register(this.email, this.password, this.name,)
      if (resp === ResponseType.SUCC) {
        //reroute to login page

        this.registeredStatus = true 

      }
      if (resp == ResponseType.INVALID_EMAIL) {
        //show error
        alert(`Error: "Registration INVALID_EMAIL"`);

      }
      



    }
  },
}


</script>

<template>
  <div v-if="!registeredStatus" id="app" class="container bg-white p-8">
    <h2 class="text-3xl font-bold text-center mb-6">Sign Up</h2>
    <form >
      <div class="mb-4">
        <input type="text" v-model="name" placeholder="Name" class="form-input">
      </div>
      <div class="mb-4">
        <input type="email" v-model="email" placeholder="Email" class="form-input">
      </div>
      <div class="mb-4">
        <input type="password" v-model="password" placeholder="Password" class="form-input">
      </div>

      <button @click.prevent="signUp" class="w-full bg-blue-500 hover:bg-blue-600 
                       text-white font-semibold py-2
                       rounded-md focus:outline-none">Sign
        Up</button>
    </form>
    <p class="mt-4 text-sm text-center
                  text-gray-600">Already have
      an account? <a href="#" class="text-blue-500 hover:underline">Sign in here</a></p>
  </div>

  <div v-if= "registeredStatus">

    <h1>Welcome user: {{ name }}</h1>  
    <!-- LOGIN PLEASE-->

  </div>

</template>

<style scoped></style>
