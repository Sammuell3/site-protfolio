<script setup>
const email = 'sammuell3@proton.me';
</script>

<template>
  <div class="hidden md:flex fixed bottom-0 right-10 flex-col items-center z-10">
    <a 
      href="mailto:sammuell3@proton.me"
      class="font-mono text-lg tracking-wider text-slate hover:text-green transition-all duration-300 transform hover:-translate-y-1"
      style="writing-mode: vertical-rl; text-orientation: mixed;"
    >
      {{ email }}
    </a>
    <div class="h-24 w-px bg-slate mt-6"></div>
  </div>
</template>