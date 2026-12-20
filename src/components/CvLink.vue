<script setup lang="ts">
import { FileText } from "lucide-vue-next";
import { person } from "../data/portfolio";
defineProps<{ download?: boolean }>();
</script>
<template>
  <a
    class="btn cv"
    :href="person.cv"
    :download="download ? '' : undefined"
    :target="download ? undefined : '_blank'"
    rel="noopener"
    ><FileText />{{ download ? "Download CV" : "View CV" }}</a
  >
</template>
