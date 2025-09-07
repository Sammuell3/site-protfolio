<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import resumePdf from '../assets/resume.pdf';

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
  // Verifica a posição do scroll imediatamente ao montar
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const navLinks = [
  { name: "Sobre", url: "#about" },
  { name: "Experiência", url: "#experience" },
  { name: "Contato", url: "#contact" },
];

// Smooth scroll manual
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

const downloadResume = () => {
  const link = document.createElement('a');
  link.href = resumePdf;
  link.download = 'Samuel-Barros-Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>


<template>
  <header
    :class="[
      'fixed top-0 z-50 w-full px-6 md:px-12 transition-all duration-300 ease-in-out',
      { 'bg-light-navy/80 shadow-lg backdrop-blur-sm': isScrolled, 'bg-transparent': !isScrolled }
    ]"
    style="transition: background-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, backdrop-filter 0.3s ease-in-out;"
  >
    <nav class="flex items-center justify-between h-20">
    <!-- Logo -->
    <div class="w-12 h-12 text-xs text-green transition-transform duration-300 hover:scale-110  text-center">
        <a
          href="#hero"
          @click.prevent="scrollTo('hero')"
          class="flex flex-col items-center"
        >
          <span>S</span>
          <span>——</span>
          <span>B</span>
        </a>
      </div>
      <!-- Links desktop -->
      <div class="hidden md:flex items-center space-x-6 text-sm">
        <ol class="flex items-center space-x-6">
          <li
            v-for="(link, index) in navLinks"
            :key="index"
            class="text-lightest-slate hover:text-green transition-colors duration-300"
          >
            <a
              :href="link.url"
              @click.prevent="scrollTo(link.url.replace('#', ''))"
              class="flex items-center cursor-pointer"
            >
              <span class="text-green font-mono text-xs mr-1">0{{ index + 1 }}.</span>
              {{ link.name }}
            </a>
          </li>
        </ol>
        <button
          @click="downloadResume"
          class="px-4 py-2 border border-green rounded text-green font-mono text-sm hover:bg-green/10 transition-colors duration-300"
        >
          Resume
        </button>
      </div>

      <!-- Mobile Menu -->
      <div class="md:hidden">
        <!-- Botão do menu mobile aqui se quiser -->
      </div>
    </nav>
  </header>
</template>

