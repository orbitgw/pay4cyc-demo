<script setup>
  import Logo from '../assets/PAY4CYC-LOGO.png';
</script>

<template>
  <nav class="navbar navbar-expand-lg" data-bs-theme="dark">
    <div class="container-fluid">
      <a class="navbar-brand" href="/"><img :src="Logo" alt="PAY4CYC Logo"/></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/auth/login">sign in</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/auth/register">sign up</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
  nav{
    position: fixed;
    width: 100%;
    padding: 12px 0px 12px 0px;
    z-index: 999;
    background-color: #000;
    top:0px;
  }
  .container-fluid{
    max-width: 1200px;
    margin: auto;
  }
  .navbar-brand{
    padding: 0px;
  }
  #navbarNavDropdown{
    justify-content: end;
    margin-left: auto;
  }
  .nav-item:hover{
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
  }
</style>