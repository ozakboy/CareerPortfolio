<script setup lang="ts">
import { values } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="values" class="section wide">
    <ChapterTitle title="我能做到什麼" caption="02 / SERVICES" />
    <p class="deck">{{ values.intro }}</p>
    <div class="services">
      <article v-for="(item, i) in values.items" :key="item.title">
        <span class="index">{{ String(i + 1).padStart(2, '0') }}</span>
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
