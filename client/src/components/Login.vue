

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

       if(resp === ResponseType.BAD_CREDENTIALS){
        this.showError = true
        this.errorInformation = "Wrong password or username"
        return
       }
        if (resp === ResponseType.INVALID_INPUT) {
        //show error
        this.showError = true;
        this.errorInformation = "INVALID_INPUT"
        return
      }

      if(resp === ResponseType.SERVER_ERROR){
        this.showError = true
        this.errorInformation = "SERVER_ERROR"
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

    <h1 class="text-center mt-3">You are now logged in</h1>

  </div>

  <div id="app" class="container d-flex justify-content-center align-items-center vh-100">
    <div class="bg-white p-4 rounded shadow" style="max-width: 400px; width: 100%;">
      <h2 class="text-center">Login</h2>
      <form>
        <div class="mb-3">
          <input type="email" v-model="email" class="form-control" placeholder="Email">
        </div>
        <div class="mb-3">
          <input type="password" v-model="password" class="form-control" placeholder="Password">
        </div>
        <button @click.prevent="LoginIn" class="btn btn-primary w-100">Login</button>
      </form>
      <p class="mt-4 text-center small text-muted">
        New user? <router-link to="/register">Create a new account</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
</style>
