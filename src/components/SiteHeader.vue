<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { Menu, X } from "lucide-vue-next";
import { sections, person } from "../data/portfolio";
import CvLink from "./CvLink.vue";
const open = ref(false),
  active = ref("Home");
function track() {
  active.value =
    sections
      .filter(
        (n) =>
          (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
            .top ?? Infinity) <= 150,
      )
      .at(-1) || "Home";
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
    active.value = "Contact";
}
onMounted(() => {
  track();
  window.addEventListener("scroll", track, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", track));
</script>
<template>
  <header @keydown.esc="open = false">
    <div class="wrap bar">
      <a class="brand" href="#home"
        ><span class="logo">HN</span><span>{{ person.name }}</span></a
      ><button
        class="toggle"
        aria-label="Toggle navigation"
        aria-controls="navigation"
        :aria-expanded="open"
        @click="open = !open"
      >
        <component :is="open ? X : Menu" />
      </button>
      <nav id="navigation" aria-label="Main" :class="{ open }">
        <a
          v-for="n in sections"
          :key="n"
          :href="'#' + n.toLowerCase()"
          :aria-current="active === n ? 'location' : undefined"
          @click="open = false"
          >{{ n }}</a
        >
      </nav>
      <CvLink class="dark" />
    </div>
  </header>
</template>
