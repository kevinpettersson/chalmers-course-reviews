<script>
import router from '@/router';
import { UserService } from '../service/UserService';
import { ResponseType } from '../service/UserService';

export default {
  // props: ['initial'],
  //emits: ['change'],

  /* state */
  data() {
    return {
      registeredSucc: false,
      showError: false,
      errorInformation: "",

      name: '',
      email: '',
      password: '',
    }
  },
  /* behaviour */
  methods: {
    async signUp() {
      if (!this.name.trim() || !this.email.trim() || !this.password.trim()) {
        this.showError = true;
        this.errorInformation = "Fields cannot be empty";
        return;
      }

      this.errorInformation = ""
      this.showError = false



      const userService = UserService.getUserServiceInstance()
      const resp = await userService.Register(this.email, this.password, this.name,)

      if (resp === ResponseType.SUCC) {
        //reroute to login page
        this.registeredSucc = true;
        this.showError = false;

        setTimeout(() => {
          router.push('/login');
        }, 3000);
        return
      }
      if (resp === ResponseType.SERVER_ERROR) {
        //show error
        this.showError = true;
        this.errorInformation = "SERVER_ERROR"
        return
      }

      if (resp === ResponseType.INVALID_EMAIL) {
        //show error
        this.showError = true;
        this.errorInformation = "INVALID_EMAIL"
        return

      }
      if (resp === ResponseType.INVALID_PASSWORD) {
        //show error
        this.showError = true;
        this.errorInformation = "INVALID_PASSWORD"
        return
      }
      if (resp === ResponseType.CREDENTIALS_ARE_TAKEN) {
        //show error
        this.showError = true;
        this.errorInformation = "CREDENTIALS_ARE_TAKEN"
        return
      }

      else {
        this.showError = true;
        this.errorInformation = "Something bad";

      }


    },
    resetForm() {
      this.showError = false
      this.errorInformation = ""
      this.email = ""
      this.name = ""
      this.name = ""
    },
  },




}


</script>

<template>

  <div v-if="showError">

    <h1>Error: {{ errorInformation }}</h1>

  </div>

  <div v-if="!registeredSucc" id="app" class="container bg-white p-8">
    <h2 class="text-3xl font-bold text-center mb-6">Sign Up</h2>
    <form>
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
      <button @click="resetForm" class="w-full bg-blue-500 hover:bg-blue-600 
                       text-white font-semibold py-2
                       rounded-md focus:outline-none">Reset
      </button>
    </form>
    <p class="mt-4 text-sm text-center text-gray-600">
      Already have an account?
      <router-link to="/login" class="text-blue-500 hover:underline">
        Log in
      </router-link>
    </p>

  </div>

  <div v-if="registeredSucc">

    <h1>Welcome user: {{ name }}</h1>
    <!-- LOGIN PLEASE-->

    <p><a href="/login" class="text-blue-500 hover:underline">Login Now</a></p>


  </div>

</template>

<style scoped></style>
