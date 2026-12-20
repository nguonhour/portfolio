<script setup lang="ts">
import { ref } from "vue";
import { ArrowUpRight, X } from "lucide-vue-next";
import type { Project } from "../data/portfolio";
defineProps<{ project: Project }>();
const detail = ref<HTMLDialogElement>();
</script>
<template>
  <article class="card project">
    <img
      :src="'/art/' + project.art + '.webp'"
      :alt="
        project.art === 'broadcast'
          ? 'Felt classroom projection screen and laptops'
          : 'Felt desk calendar and textbooks'
      "
      width="640"
      height="640"
      loading="lazy"
    />
    <div class="pad">
      <small>{{ project.status }}</small>
      <h3>{{ project.name }}</h3>
      <p>{{ project.summary }}</p>
      <b>{{ project.role }}</b>
      <p class="mono">{{ project.period }}</p>
      <div class="chips">
        <span v-for="s in project.stack" :key="s">{{ s }}</span>
      </div>
      <button class="btn dark" @click="detail?.showModal()">
        View Details <ArrowUpRight />
      </button>
    </div>
    <dialog
      ref="detail"
      :aria-label="project.name"
      @click.self="detail?.close()"
    >
      <div class="pad">
        <button
          class="close"
          aria-label="Close details"
          @click="detail?.close()"
        >
          <X /></button
        ><small>{{ project.status }}</small>
        <h2>{{ project.name }}</h2>
        <p>{{ project.summary }}</p>
        <h3>Problem</h3>
        <p>{{ project.problem }}</p>
        <h3>
          {{
            project.art === "broadcast"
              ? "Current work"
              : "Implemented features"
          }}
        </h3>
        <ul>
          <li v-for="t in project.tasks" :key="t">{{ t }}</li>
        </ul>
        <h3>Architecture</h3>
        <p>{{ project.architecture }}</p>
        <h3>Technology stack</h3>
        <p>{{ project.stack.join(" · ") }}</p>
      </div>
    </dialog>
  </article>
</template>
