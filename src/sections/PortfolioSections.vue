<script setup lang="ts">
import {
  UserRound,
  BriefcaseBusiness,
  Layers,
  Code2,
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Database,
  Server,
  Workflow,
  Radio,
  PanelsTopLeft,
  Check,
} from "lucide-vue-next";
import { person, projects, education, job, skills } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard.vue";
import CvLink from "../components/CvLink.vue";
const purchaseScreenshot = Object.values(
  import.meta.glob<string>(
    "/src/assets/ancle-hai-purchase-system.{png,jpg,webp}",
    { eager: true, import: "default" },
  ),
)[0];
const icons = [Code2, PanelsTopLeft, Server, Database, Radio, Workflow];
</script>
<template>
  <div class="wrap sections">
    <section id="about" class="card about">
      <div>
        <h2><UserRound />About Me</h2>
        <p>{{ person.profile }}</p>
        <span class="location"><MapPin />{{ person.place }}</span>
      </div>
      <div class="photo">
        <img
          src="/art/portrait.webp"
          :alt="person.name"
          width="160"
          height="200"
          loading="lazy"
        />
      </div>
    </section>
    <section id="experience">
      <h2><BriefcaseBusiness />Internship Experience</h2>
      <article class="card pad timeline">
        <div class="internship-intro">
          <div>
            <small>{{ job.period }}</small>
            <h3>{{ job.title }}</h3>
            <strong>{{ job.company }}</strong>
            <h4>{{ job.project }}</h4>
            <p>{{ job.summary }}</p>
          </div>
          <img
            src="/art/restaurant-purchasing.webp"
            alt="Wool-felt produce crate, purchase checklist and hotpot"
            width="720"
            height="480"
            loading="lazy"
          />
        </div>
        <img
          v-if="purchaseScreenshot"
          :src="purchaseScreenshot"
          alt="Sign-in screen for the Ancle Hai and Haila Purchase System"
          loading="lazy"
          class="purchase-preview"
        />
        <div class="two">
          <div>
            <h4>Responsibilities</h4>
            <ul>
              <li v-for="t in job.tasks" :key="t">{{ t }}</li>
            </ul>
          </div>
          <div>
            <h4>Achievements</h4>
            <p v-for="t in job.results" :key="t" class="check">
              <Check />{{ t }}
            </p>
          </div>
        </div>
      </article>
    </section>
    <section id="projects">
      <h2><Layers />Academic Projects</h2>
      <div class="two">
        <ProjectCard v-for="p in projects" :key="p.name" :project="p" />
      </div>
    </section>
    <section id="skills">
      <h2><Code2 />Technical Skills</h2>
      <div class="skillgrid">
        <article v-for="(list, name, i) in skills" :key="name" class="card pad">
          <component :is="icons[i]" />
          <h3>{{ name }}</h3>
          <div class="chips">
            <span v-for="s in list" :key="s">{{ s }}</span>
          </div>
        </article>
      </div>
    </section>
    <section id="education">
      <h2><GraduationCap />Education</h2>
      <div class="card pad">
        <div class="education-logos">
          <img
            src="/school-logo.png"
            alt="Institute of Technology of Cambodia emblem"
            width="60"
            height="60"
            loading="lazy"
          /><img
            src="/department-logo.png"
            alt="Department emblem"
            width="60"
            height="60"
            loading="lazy"
          />
        </div>
        <small>{{ education.period }}</small>
        <h3>{{ education.school }}</h3>
        <p>{{ education.status }}</p>
        <p>Expected final defense · {{ education.defense }}</p>
        <h4>Languages</h4>
        <p>{{ education.languages }}</p>
      </div>
    </section>
    <section id="contact" class="card pad contact">
      <h2>Let's Build Something Together</h2>
      <p>{{ person.availability }}</p>
      <div class="actions">
        <a class="btn dark" :href="person.linkedin">LinkedIn <ArrowUpRight /></a
        ><a class="btn" :href="person.github">GitHub <ArrowUpRight /></a
        ><CvLink download />
      </div>
    </section>
  </div>
</template>
