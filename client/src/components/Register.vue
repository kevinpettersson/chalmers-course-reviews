<script>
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
        this.ErrorInformation = "Fields cannot be empty";

        return;
      }

      const userService = UserService.getUserServiceInstance()
      const resp = await userService.Register(this.email, this.password, this.name,)
      
      if (resp === ResponseType.SUCC) {
        //reroute to login page

        this.registeredSucc = true;
        this.showError = false;

      }
      if (resp == ResponseType.INVALID_EMAIL) {
        //show error
        this.showError = true;
        this.ErrorInformation = resp.toString();
      }
      if (resp == ResponseType.SERVER_ERROR) {
        //show error
        this.showError = true;
        this.ErrorInformation = resp.toString();
      }
      //TODO handle more cases. 




    },
    resetForm(){
    this.showError = false
    this.errorInformation = ""
    this.email = ""
    this.name = ""
    this.name = ""
  }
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
    <p class="mt-4 text-sm text-center
                  text-gray-600">Already have
      an account? <a href="/login" class="text-blue-500 hover:underline">TODO</a></p>
  </div>

  <div v-if="registeredSucc">

    <h1>Welcome user: {{ name }}</h1>
    <!-- LOGIN PLEASE-->

    <p><a href="/login" class="text-blue-500 hover:underline">Login Now</a></p>


  </div>

</template>

<style scoped></style>
