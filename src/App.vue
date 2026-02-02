<script setup>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <Navbar />
  <main>
      <RouterView />
  </main>
  <Footer />
</template>

<style scoped>
  main{
    position: relative;
    margin-top: 64px;
    min-height: calc(100% - 64px);
    width: 100%;
    height: auto;
  }
</style>