

<script>
import router from '@/router';
import { UserService } from '../service/UserService';
import { ResponseType } from '../service/UserService';

export default {
  props: [ 'initial' ],
  emits: [ 'change' ],

  /* state */
  data() {
    return {
      showError: false,
      errorInformation: "",
      loginSucc: false, 
      email: '',
      password: '',
    }
  },
  /* behaviour */
  methods: {
    async LoginIn() {

      if (!this.email.trim() || !this.password.trim()) {
        this.showError = true;
        this.errorInformation = "Fields cannot be empty";

        return;
      }

      const userService = UserService.getUserServiceInstance()
      const resp = await userService.Login(this.email, this.password)

       if (resp === ResponseType.SUCC) {

        this.loginSucc = "LoginSucc"

        setTimeout(() => {
          router.push('/');
        }, 3000);

        this.email = "" 
        this.password = ""
       
        return
       }

       if(resp === ResponseType.SERVER_ERROR){
        this.showError = true
        this.errorInformation = "SERVER_ERROR"
        return
       }
        if (resp === ResponseType.INVALID_EMAIL) {
        //show error
        this.showError = true;
        this.errorInformation = "INVALID_EMAIL_FORMAT"
        return

      }
      if (resp === ResponseType.INVALID_PASSWORD) {
        //show error
        this.showError = true;
        this.errorInformation = "INVALID_PASSWORD_FORMAT"
        return
      }
    },
    resetForm(){
    this.showError = false
    this.errorInformation = ""

    this.email = ""
    this.name = ""
  }
  },
}


</script>

<template>

  <div v-if="showError">

    <h1>Error: {{ errorInformation }}</h1>

  </div>

  <div v-if="loginSucc">

    <h1>You are log in now</h1>

  </div>
  

    <div id="app" class="container bg-white p-8">
        <h2 class="text-3xl font-bold text-center mb-6">Login</h2>
        <form>
            <div class="mb-4">
                <input type="email" v-model="email" 
                       placeholder="Email" 
                       class="form-input">
            </div>
            <div class="mb-4">
                <input type="password" v-model="password"
                       placeholder="Password" 
                       class="form-input">
            </div>
          
            <button @click.prevent="LoginIn"
                class="w-full bg-blue-500 hover:bg-blue-600 
                       text-white font-semibold py-2
                       rounded-md focus:outline-none">Login
                Up</button>
        </form>
        <p class="mt-4 text-sm text-center
                  text-gray-600">New user? <router-link to="/register" class="text-blue-500 hover:underline">
        create a new account
      </router-link></p>
        <p class="mt-4 text-sm text-center
                  text-gray-600">Forget Password?<a href="#" class="text-blue-500 hover:underline">Sign in here</a></p>
           
                  
    </div>

</template>

<style scoped>

</style>
