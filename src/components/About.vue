<script setup>
</script>
<template>
  <section id="about" class="py-24 px-4 sm:px-6 lg:px-8">
    <h2
    class="flex items-center text-2xl md:text-3xl font-bold text-lightest-slate mb-10 relative w-full whitespace-nowrap"
    >
      <span class="text-emerald-400 font-mono text-xl md:text-2xl mr-3">01.</span>
      <span class="mr-4">Sobre Mim</span>
      <span class="block h-px bg-gray-700 w-full md:w-48 ml-4"></span>
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-5 gap-12">
      <div class="md:col-span-3 text-gray-400">
        <p class="mb-4">
          Olá! Eu sou Samuel Barros, um desenvolvedor de software full stack,
          que gosta de construir coisas que vivem na internet. Desenvolvo sites
          e aplicativos web excepcionais que fornecem interfaces de usuário
          intuitivas e perfeitas com backends eficientes e modernos.
        </p>
        <p class="mb-4">
          Atualmente, sou dono da
          <a href="#" class="text-emerald-400 hover:underline relative hover:text-emerald-300 transition-colors duration-200">
            [Nome da Empresa]
          </a>, onde trabalho em uma variedade interessante e significativa de
          projetos todos os dias.
        </p>
        <p class="mb-4">
          Aqui estão algumas das tecnologias que estou usando recentemente:
        </p>
        <ul
          class="grid grid-cols-2 gap-2 font-mono text-sm text-gray-300"
        >
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>JavaScript (ES6+)
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>TypeScript
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>React
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Node.js
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Next.js
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Vue.js
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Java
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Spring Boot
          </li>
          <li class="flex items-center">
            <span class="text-emerald-400 mr-2">▹</span>Python
          </li>
        </ul>
      </div>
      <div class="md:col-span-2 relative h-80 w-full max-w-xs mx-auto md:mx-0">
        <div class="relative w-full h-full group">
          <!-- Container da borda animada -->
          <div
            class="absolute inset-0 border-2 border-emerald-400 rounded-md transition-all duration-300 transform group-hover:translate-x-3 group-hover:translate-y-3 z-10 pointer-events-none"
          ></div>

          <!-- Overlay verde que some ao passar o mouse -->
          <div
            class="absolute inset-0 bg-emerald-400/20 rounded-md transition-opacity duration-300 group-hover:opacity-0 z-20 mix-blend-multiply"
          ></div>

          <!-- Container da imagem -->
          <div class="relative w-full h-full overflow-hidden rounded-md bg-gray-600 z-0">
            <img
              src="https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg"
              alt="Samuel Barros"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

