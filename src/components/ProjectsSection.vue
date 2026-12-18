<script setup lang="ts">
import { projects } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
import { onMounted, onUnmounted } from 'vue'

const expandedForPrint = new Set<HTMLDetailsElement>()

function expandProjects() {
  document.querySelectorAll<HTMLDetailsElement>('#projects details:not([open])').forEach(details => {
    expandedForPrint.add(details)
    details.open = true
  })
}

function restoreProjects() {
  expandedForPrint.forEach(details => { details.open = false })
  expandedForPrint.clear()
}

onMounted(() => {
  window.addEventListener('beforeprint', expandProjects)
  window.addEventListener('afterprint', restoreProjects)
})
onUnmounted(() => {
  window.removeEventListener('beforeprint', expandProjects)
  window.removeEventListener('afterprint', restoreProjects)
})

const base = import.meta.env.BASE_URL

</script>

<template>
  <section id="projects" class="section wide">
    <ChapterTitle title="專案實績" caption="03 / PROJECTS" />
    <p class="deck">{{ projects.intro }}</p>
    <article v-for="(project, i) in projects.items" :id="project.id" :key="project.name" class="case">
      <div class="case-media">
        <div class="case-cover">
          <small>PROJECT / 0{{ i + 1 }}</small>
          <h3>{{ project.name }}</h3>
          <p>{{ project.subtitle }}</p>
          <img v-if="project.image"
            :src="base + 'projects/' + project.image" :alt="project.name + ' 畫面'" />
          <a v-if="project.url" :href="project.url" target="_blank" rel="noopener">開啟網站 ↗</a>
          <span v-else>{{ project.kind }}</span>
        </div>
        <ul class="chips">
          <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
        </ul>
      </div>
      <div class="case-copy">
        <p class="case-desc">{{ project.description }}</p>
        <details>
          <summary>技術亮點與整合</summary>
          <ul class="points">
            <li v-for="item in [...project.highlights, ...project.integrations]" :key="item">{{ item }}</li>
          </ul>
        </details>
      </div>
    </article>
  </section>
</template>
