<script>
export default {
    name: 'Navbar',}
</script>


<template>

    <nav class="navbar bg-body-tertiary">
        <div class="container-fluid">
           <!-- <a href="index.html" class="navbar-brand">Project Group 4</a>-->
            <p class="navbar-brand">
      
      <router-link to="/" class="text-blue-500 hover:underline">
        Project Group 4
      </router-link>
    </p>
            <form class="d-flex" role="search">
                <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <button class="btn btn-outline-success" type="submit">Search</button>
            </form>
            <p class="d-flex"><router-link to="/login" class="text-blue-500 hover:underline">
        login
      </router-link>
    </p>
        </div>
    </nav>
</template>

<style scoped>
</style>