<script setup>
import MenuNavbar from "./components/MenuNavbar.vue";
import Home from "./views/Home.vue";
import Email from "./components/Email.vue";
import Footer from "./components/Footer.vue";
</script>
<template>
<div class="min-h-screen font-sans">
  <MenuNavbar />
  <div class="flex justify-between">
  
    <main class="container mx-auto px-6 py-24 md:px-20 lg:px-40 xl:px-64 flex-grow">
      <Home />
    </main>
    <Email />
  </div>
  <Footer />  
</div>
</template>
