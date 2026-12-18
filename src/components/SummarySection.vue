<script setup lang="ts">
import { summary } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="summary" class="section wide">
    <ChapterTitle title="職涯摘要" caption="01 / PROFILE" />
    <div class="bio">
      <aside class="ink">
        <h3>核心技術</h3>
        <div v-for="item in summary.highlights" :key="item.label">
          <b>{{ item.label }}</b>
          <p>{{ item.value }}</p>
        </div>
      </aside>
      <div class="story">
        <p v-for="paragraph in summary.paragraphs" :key="paragraph" v-html="paragraph"></p>
      </div>
    </div>
  </section>
</template>
