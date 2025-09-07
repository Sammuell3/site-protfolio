<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from "vue";

const jobs = [
  {
    company: "Projetos Pessoais",
    title: "Desenvolvedor Full Stack",
    range: "2022 - 2023",
    url: "https://github.com/Sammuell3",
    responsibilities: [
      "Desenvolvimento de interfaces de usuário responsivas e interativas utilizando Vue.js e React",
      "Implementação de designs modernos com Tailwind CSS e componentes reutilizáveis",
      "Colaboração com equipes remotas utilizando Git e metodologias ágeis",
    ],
  },
  {
    company: "Estudos e Cursos",
    title: "Estudante de Desenvolvimento Web",
    range: "2021 - 2022",
    url: "https://www.dio.me/users/samuelsongsytlbry",
    responsibilities: [
      "Estudos básicos em JavaScript moderno (ES6+), HTML5 e CSS3",
      "Estudo de frameworks front-end como React, Vue.js e suas ecossistemas",
      "Desenvolvimento de projetos práticos para construção de portfólio",
    ],
  },
];



const state = ref(0);
const isMobile = ref(window.innerWidth < 768);
const indicator = ref({ size: 0, offset: 0 });
const tabRefs = ref([]);

const setActiveTab = async (index) => {
  state.value = index;
  await nextTick();
  updateIndicator();
};

const updateLayout = () => {
  isMobile.value = window.innerWidth < 768;
  updateIndicator();
};

const updateIndicator = () => {
  const activeEl = tabRefs.value[state.value];
  if (activeEl) {
    if (isMobile.value) {
      indicator.value = {
        size: activeEl.offsetWidth,
        offset: activeEl.offsetLeft,
      };
    } else {
      indicator.value = {
        size: activeEl.offsetHeight,
        offset: activeEl.offsetTop,
      };
    }
  }
};

onMounted(() => {
  window.addEventListener("resize", updateLayout);
  updateIndicator();
});

onUnmounted(() => {
  window.removeEventListener("resize", updateLayout);
});

const indicatorStyle = computed(() => {
  if (isMobile.value) {
    return {
      transform: `translateX(${indicator.value.offset}px)`,
      width: `${indicator.value.size}px`,
      height: "2px",
    };
  }
  return {
    transform: `translateY(${indicator.value.offset}px)`,
    height: `${indicator.value.size}px`,
    width: "2px",
  };
});
</script>

<template>
  <section id="experience" class="py-24 max-w-4xl mx-auto">
    <h2
      class="flex items-center text-2xl md:text-3xl font-bold text-lightest-slate mb-10 relative w-full whitespace-nowrap"
    >
      <span class="text-green font-mono text-xl md:text-2xl mr-3">02.</span>
      <span class="mr-4">Onde Trabalhei</span>
      <span class="hidden md:block h-px bg-light-navy w-full md:w-48 ml-4"></span>
    </h2>

    <div class="flex flex-col md:flex-row gap-10 md:gap-20">
      <!-- Tabs -->
      <div class="relative flex md:flex-col overflow-x-auto md:overflow-visible">

        <!-- Botões -->
        <div
          v-for="(job, index) in jobs"
          :key="index"
          ref="tabRefs"
          class="relative"
        >
          <button
            @click="setActiveTab(index)"
            :class="[
              'px-5 py-2 text-left font-mono text-sm transition-colors duration-300 w-full md:w-48',
              state === index
                ? 'text-green bg-light-navy'
                : 'text-slate hover:bg-light-navy/50 hover:text-green',
            ]"
          >
            {{ job.company }}
          </button>
        </div>
      </div>

      <!-- Conteúdo -->
      <div class="flex-1 min-h-[300px]">
        <h3 class="text-xl font-semibold text-lightest-slate">
          <span>{{ jobs[state]?.title }}</span>
          <span v-if="jobs[state]?.url" class="text-green">
            @
            <a
              :href="jobs[state].url"
              class="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ jobs[state].company }}
            </a>
          </span>
        </h3>
        <p class="font-mono text-sm text-light-slate mt-1 mb-6">
          {{ jobs[state]?.range }}
        </p>
        <ul class="space-y-3">
          <li
            v-for="(resp, i) in jobs[state].responsibilities"
            :key="i"
            class="flex items-start"
          >
            <span class="text-green mr-4 mt-1 leading-tight">▹</span>
            <span class="text-slate leading-relaxed">{{ resp }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
