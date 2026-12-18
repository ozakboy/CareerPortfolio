<script setup lang="ts">
import { skillGroups } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="skills" class="section wide">
    <ChapterTitle title="工作技能" caption="04 / EXPERTISE" />
    <article v-for="(group, i) in skillGroups" :key="group.title" class="skill">
      <h3><small>0{{ i + 1 }}</small>{{ group.title }}</h3>
      <ul class="points">
        <li v-for="item in group.items" :key="item">{{ item }}</li>
      </ul>
    </article>
  </section>
</template>
