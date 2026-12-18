<script setup lang="ts">
import { techStack } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="stack" class="section wide">
    <ChapterTitle title="技術棧總覽" caption="06 / TOOLKIT" />
    <div v-for="row in techStack" :key="row.category" class="tools">
      <h3>{{ row.category }}</h3>
      <ul class="chips">
        <li v-for="tech in row.technologies" :key="tech">{{ tech }}</li>
      </ul>
    </div>
  </section>
</template>
