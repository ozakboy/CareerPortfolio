<script setup lang="ts">
import { profile, hero } from '../data/resume'
import ChapterTitle from './ChapterTitle.vue'
</script>

<template>
  <section id="contact" class="section wide">
    <ChapterTitle title="聯繫方式" caption="07 / CONTACT" />
    <div class="contact-panel ink">
      <div>
        <h3>一起聊聊你的專案</h3>
        <p>{{ profile.fullName }} · {{ hero.status }}</p>
      </div>
      <div>
        <a :href="'mailto:' + profile.email">Email <span>{{ profile.email }} ↗</span></a>
        <a :href="profile.lineUrl">LINE <span>{{ profile.lineId }} ↗</span></a>
        <a :href="profile.github">GitHub <span>github.com/{{ profile.name }} ↗</span></a>
      </div>
    </div>
  </section>
</template>
