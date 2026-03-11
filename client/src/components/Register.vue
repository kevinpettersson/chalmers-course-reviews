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

      const errorMap = {
        [ResponseType.SERVER_ERROR]: "SERVER_ERROR",
        [ResponseType.INVALID_EMAIL]: "INVALID_EMAIL",
        [ResponseType.INVALID_PASSWORD]: "INVALID_PASSWORD",
        [ResponseType.CREDENTIALS_ARE_TAKEN]: "CREDENTIALS_ARE_TAKEN",
        [ResponseType.INVALID_INPUT]: "INVALID_INPUT"
      };

      switch (resp) {
        case ResponseType.SUCC:
          this.registeredSucc = true;
          this.showError = false;

          setTimeout(() => {
            router.push('/login');
          }, 3000);
          break;

        case ResponseType.SERVER_ERROR:
        case ResponseType.INVALID_EMAIL:
        case ResponseType.INVALID_PASSWORD:
        case ResponseType.CREDENTIALS_ARE_TAKEN:
        case ResponseType.INVALID_INPUT:
          this.showError = true;
          this.errorInformation = errorMap[resp];
          break;

        default:
          this.showError = true;
          this.errorInformation = "Unexpected error";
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
    <div class="d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1>Error: {{ errorInformation }}</h1>
    </div>
  </div>

  <div v-if="!registeredSucc" id="app" class="container d-flex justify-content-center align-items-center vh-100">
    <div class="bg-white p-4 rounded shadow" style="max-width: 400px; width: 100%;">
      <h2 class="text-3xl font-bold text-center m-6">Sign Up</h2>

      <form>
        <div class="mb-3">
          <input type="text" v-model="name" placeholder="Name" class="form-control">
        </div>
        <div class="mb-3">
          <input type="email" v-model="email" placeholder="Email" class="form-control">
        </div>
        <div class="mb-3">
          <input type="password" v-model="password" placeholder="Password" class="form-control">
        </div>
        <button @click.prevent="signUp" class="btn btn-primary w-100 mb-3">Sign Up</button>
        <button @click="resetForm" class="btn btn-primary w-100 mb-3">Reset</button>
      </form>

      <p class="mt-4 text-center small text-muted">
        Already have an account? <router-link to="/login">Log in</router-link>
      </p>
    </div>
  </div>

  <div v-if="registeredSucc">
    <div class="d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1>Account created successfully</h1>
      <p>Redirecting you to login...</p>
    </div>
  </div>

</template>

<style scoped></style>
