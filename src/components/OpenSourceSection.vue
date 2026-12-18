<script setup lang="ts">
import { openSource } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="opensource" class="section wide">
    <ChapterTitle title="開源套件" caption="05 / OPEN SOURCE" />
    <div class="library ink">
      <strong>{{ openSource.items.length }}</strong>
      <p>{{ openSource.intro }}</p>
      <a href="https://www.nuget.org/profiles/ozakboy">NuGet ↗</a>
    </div>
    <article v-for="item in openSource.items" :key="item.name" class="package">
      <div>
        <small>{{ item.family }} · v{{ item.version }}</small>
        <h3>{{ item.name }}</h3>
      </div>
      <p>{{ item.description }}</p>
      <div class="links">
        <a :href="item.nuget">NuGet ↗</a>
        <a :href="item.github">GitHub ↗</a>
      </div>
    </article>
  </section>
</template>
