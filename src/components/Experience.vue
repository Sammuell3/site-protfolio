<script setup>
import { ref } from 'vue';

  const jobs = [
    {
      company: "Galt's Gulch Ind.",
      title: 'Chief Architect',
      range: '2021 - Present',
      url: '#',
      responsibilities: [
        'Develop and maintain critical components of the company’s infrastructure, ensuring scalability and reliability for our services.',
        'Collaborate with cross-functional teams including design, product management, and other engineers to create high-quality products.',
        'Implement new features and improvements with a focus on performance and user experience, using technologies like React and Node.js.',
      ],
    },
    {
      company: 'Taggart Transcontinental',
      title: 'Lead Engineer',
      range: '2019 - 2021',
      url: '#',
      responsibilities: [
        'Led a team of engineers in developing a new logistics platform, which improved efficiency by 25%.',
        'Architected and implemented a microservices-based system that enhanced the scalability of our core products.',
        'Mentored junior engineers, providing guidance on best practices in software development and code quality.',
      ],
    },
    {
      company: 'Starnes Aviation',
      title: 'Software Engineer',
      range: '2017 - 2019',
      url: '#',
      responsibilities: [
        'Built and maintained the front-end of the main customer-facing application using modern JavaScript frameworks.',
        'Worked closely with the UI/UX team to translate design mockups into functional, responsive web pages.',
        'Contributed to the development of internal tools that streamlined the workflow for the operations team.',
      ],
    },
  ];
const state = ref(0)

const setActiveTab = (index) => {
  state.value = index;
};

</script>
<template>
    <section id="experience" class="py-24 max-w-3xl mx-auto">
      <h2 class="flex items-center text-2xl md:text-3xl font-bold text-lightest-slate mb-10 relative w-full whitespace-nowrap">
        <span class="text-green font-mono text-xl md:text-2xl mr-3">02.</span>
        <span class="mr-4">Where I’ve Worked</span>
        <span class="hidden md:block h-px bg-light-navy w-full md:w-48 ml-4"></span>
      </h2>

      <div class="flex flex-col md:flex-row gap-8">
        <!-- Tabs -->
        <div class="relative flex md:flex-col overflow-x-auto md:overflow-visible">
          <div 
            class="absolute top-0 left-0 w-full h-0.5 md:w-0.5 md:h-10 bg-green transition-all duration-300 ease-in-out"
            :style="{
              transform: state.value >= 0 ? `translateX(${state.value * 150}px)` : 'translateX(0)',
              width: '150px',
              '--tw-translate-y': state.value >= 0 ? `${state.value * 40}px` : '0',
            }"
            :class="{
              'md:translate-y-[var(--tw-translate-y)]': true,
              'md:translate-x-0': true
            }"
          ></div>
          <div v-for="(job, index) in jobs" :key="index">
            <button
              @click="setActiveTab(index)"
              :class="[
                'h-10 px-5 py-2 text-left whitespace-nowrap font-mono text-sm w-[150px] transition-colors duration-300',
                state.value === index ? 'text-green bg-light-navy' : 'text-slate hover:bg-light-navy/50 hover:text-green'
              ]"
            >
              {{ job.company }}
            </button>
          </div>
        </div>

       
        <div v-if="jobs.length > 0">
          <h3 class="text-xl font-semibold text-lightest-slate">
            <span>{{ jobs[state.value]?.title || '' }}</span>
            <span v-if="jobs[state.value]?.url" class="text-green">
              @ 
              <a :href="jobs[state.value]?.url" class="hover:underline" target="_blank" rel="noopener noreferrer">
                {{ jobs[state.value]?.company || '' }}
              </a>
            </span>
          </h3>
          <p v-if="jobs[state.value]?.range" class="font-mono text-sm text-light-slate mt-1 mb-6">
            {{ jobs[state.value].range }}
          </p>
          <ul v-if="jobs[state.value]?.responsibilities" class="space-y-3">
            <li v-for="(resp, i) in jobs[state.value].responsibilities" :key="i" class="flex items-start">
              <span class="text-green mr-4 mt-1 leading-tight">▹</span>
              <span class="text-slate leading-relaxed">{{ resp }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
</template>