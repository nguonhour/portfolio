<script setup lang="ts">
import SiteHeader from "./components/SiteHeader.vue";
import HeroSection from "./sections/HeroSection.vue";
import PortfolioSections from "./sections/PortfolioSections.vue";
import { person, sections } from "./data/portfolio";
import { useMotion } from "./composables/motion";
useMotion();
</script>
<template>
  <a class="skip" href="#main">Skip to content</a><SiteHeader />
  <main id="main"><HeroSection /><PortfolioSections /></main>
  <footer class="wrap">
    <a class="logo" href="#home" aria-label="HN — Back to top">HN</a>
    <div>
      © {{ new Date().getFullYear() }} {{ person.name }}<br />Built with Vue.js
      and TypeScript
    </div>
    <div class="footlinks">
      <a v-for="n in sections" :key="n" :href="'#' + n.toLowerCase()">{{
        n
      }}</a><a :href="person.github">GitHub</a
      ><a :href="person.linkedin">LinkedIn</a><a href="#home">Back to top ↑</a>
    </div>
  </footer>
</template>
