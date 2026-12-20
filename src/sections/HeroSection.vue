<script setup lang="ts">
import {
  ArrowDownRight,
  Github,
  Linkedin,
  MapPin,
  ArrowUpRight,
} from "lucide-vue-next";
import { person } from "../data/portfolio";
import CvLink from "../components/CvLink.vue";
</script>
<template>
  <section id="home" class="hero wrap">
    <div class="intro">
      <span class="status"><i />Open to Work</span>
      <h1>
        <small>Hi, I’m</small>{{ person.name }}<span class="period">.</span>
      </h1>
      <p class="role">{{ person.title }}</p>
      <p class="lead">
        I build full-stack applications, from classroom tools to the systems
        that support everyday business.
      </p>
      <div class="actions">
        <a class="btn dark" href="#projects">View Projects <ArrowDownRight /></a
        ><CvLink />
      </div>
      <div class="social">
        <a :href="person.github"><Github />GitHub<ArrowUpRight /></a
        ><a :href="person.linkedin"><Linkedin />LinkedIn<ArrowUpRight /></a>
      </div>
    </div>
    <figure>
      <img
        src="/art/studio.webp"
        srcset="/art/studio-small.webp 600w, /art/studio.webp 1160w"
        sizes="(max-width:760px) 95vw, 52vw"
        alt="Needle-felt laptop, cloud and database above a miniature desk"
        fetchpriority="high"
        width="1160"
        height="774"
      />
      <figcaption><MapPin :size="15" />{{ person.place }}</figcaption>
    </figure>
  </section>
</template>
