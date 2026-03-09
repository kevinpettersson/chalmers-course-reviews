import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.css'
// Import Bootstrap JS (includes Popper.js)
import 'bootstrap/dist/js/bootstrap.bundle.js'
import VueAwesomePaginate from 'vue-awesome-paginate';
import 'vue-awesome-paginate/dist/style.css'


const app = createApp(App)

app.use(VueAwesomePaginate)

app.use(router)

app.mount('#app')
