<script setup>
import { ref } from "vue";
import Menubar from "primevue/menubar";
import Badge from "primevue/badge";
import Button from "primevue/button";

const items = ref([
  {
    label: "Home",
    href: "/",
    icon: "pi pi-home",
  },
  {
    label: "Hero",
    href: "#hero",
    icon: "pi pi-home",
  },
  {
    label: "Contact",
    href: "#contact",
    icon: "pi pi-phone",
  },
  {
    label: "About",
    href: "#about",
    icon: "pi pi-info",
  },
  {
    label: "Experiences",
    href: "#experiences",
    icon: "pi pi-briefcase",
  },
  {
    label: "Projects",
    icon: "pi pi-search",
    badge: 3,
    items: [
      {
        label: "Core",
        icon: "pi pi-bolt",
        shortcut: "⌘+S",
      },
      {
        label: "Blocks",
        icon: "pi pi-server",
        shortcut: "⌘+B",
      },
      {
        separator: true,
      },
      {
        label: "UI Kit",
        icon: "pi pi-pencil",
        shortcut: "⌘+U",
      },
    ],
    
  },
]);
</script>

<template>
  <header class="fixed top-0 z-50 w-full px-6 md:px-12 transition-all duration-300 ease-in-out">
    <Menubar :model="items">
      <template #start>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(50, 50) rotate(0)">
      <polygon
        points="50,0 25,-43.3 -25,-43.3 -50,0 -25,43.3 25,43.3"
        stroke="currentColor"
        strokeWidth="5"
        fill="transparent"
        strokeLinejoin="round"
      />
      <text
        x="-1"
        y="12"
        fontFamily="monospace"
        fontSize="50"
        fill="currentColor"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        S
      </text>
    </g>
  </svg>
      </template>
      <template #item="{ item, props, hasSubmenu, root }">
        <a v-ripple class="flex items-center" v-bind="props.action">
          <span>{{ item.label }}</span>
          <Badge
            v-if="item.badge"
            :class="{ 'ml-auto': !root, 'ml-2': root }"
            :value="item.badge"
          />
          <span
            v-if="item.shortcut"
            class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1"
            >{{ item.shortcut }}</span
          >
          <i
            v-if="hasSubmenu"
            :class="[
              'pi pi-angle-down ml-auto',
              { 'pi-angle-down': root, 'pi-angle-right': !root },
            ]"
          ></i>
        </a>
      </template>
      <template #end>
        <div class="flex items-center gap-2">
          <Button label="Curriculo" icon="pi pi-file" />
        </div>
      </template>
    </Menubar>
  </header>
</template>

