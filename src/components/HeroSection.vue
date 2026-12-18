<script setup lang="ts">
import { hero, openSource, profile, projects, skillGroups } from '../data/resume'

const base = import.meta.env.BASE_URL
const stats = [
  { value: projects.items.length, label: '完整交付專案', href: '#projects' },
  { value: openSource.items.length, label: 'NuGet 套件', href: '#opensource' },
  { value: skillGroups.length, label: '技術領域', href: '#skills' },
]
</script>

<template>
  <section id="top" class="hero section">
    <div class="wide">
      <div class="showcase">
        <div class="profile">
          <img :src="base + profile.portrait" :alt="profile.fullName" fetchpriority="high" />
          <div>
            <h1>{{ profile.fullName }}</h1>
            <p class="role">{{ profile.title }}</p>
            <p class="tech">{{ profile.tagline }}</p>
            <a href="#contact">聯絡我 ↗</a>
          </div>
        </div>
        <div class="featured">
          <h2>精選專案</h2>
          <div class="cards">
            <a class="card trade" href="#tidetrade">
              <h3>TideTrade</h3>
              <p>台股當沖交易系統</p>
              <span aria-hidden="true">→</span>
              <svg viewBox="0 0 300 145" aria-hidden="true">
                <defs>
                  <pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M25 0H0V25" fill="none" stroke="#314878" />
                  </pattern>
                  <linearGradient id="area" x2="0" y2="1">
                    <stop stop-color="#1ce7cc" stop-opacity=".55" />
                    <stop offset="1" stop-color="#1ce7cc" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <rect width="300" height="145" fill="url(#grid)" />
                <path d="M0 110L27 99 39 106 72 65 84 86 99 76 115 95 137 50 147 62 171 29 195 65 205 52 217 57 244 18 256 29 282 8 300 20V145H0Z"
                  fill="url(#area)" stroke="#43efcc" stroke-width="2" />
              </svg>
            </a>
            <a class="card memo" href="#feeding-memo">
              <h3>Feeding<br />Memo</h3>
              <p>小奶瓶日記</p>
              <span aria-hidden="true">→</span>
              <img :src="base + 'projects/feeding-memo.webp'" alt="" />
            </a>
          </div>
        </div>
      </div>
      <div class="intro">
        <div>
          <h2>{{ hero.headline }}</h2>
          <p class="muted">{{ hero.lead }}</p>
          <p class="muted">{{ hero.status }} · <a :href="profile.github">GitHub ↗</a></p>
        </div>
        <a v-for="stat in stats" :key="stat.href" :href="stat.href" class="stat">
          <strong>{{ stat.value }}</strong>{{ stat.label }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: radial-gradient(ellipse at 85% 25%, var(--accent-soft), transparent 70%);
}
.showcase, .cards, .intro {
  display: grid;
  gap: 24px;
}
.showcase {
  grid-template-columns: 36% 1fr;
  align-items: center;
}
.profile {
  display: flex;
  align-items: center;
  gap: 20px;
  border-right: 1px solid var(--border-strong);
  padding-right: 18px;
  min-height: 240px;
}
.profile img {
  width: 42%;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 14%;
}
h1 {
  font-size: clamp(2rem, 3.4vw, 2.85rem);
  line-height: 1.25;
}
.role, .featured h2 {
  color: var(--accent);
  font-size: 1.75rem;
  font-weight: 700;
}
.tech {
  font-weight: 500;
  line-height: 1.45;
  margin: 8px 0 16px;
}
.featured h2 {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 14px;
}
.featured h2::after {
  content: '';
  height: 1px;
  background: currentColor;
  flex: 1;
}
.cards {
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 22px;
  padding: 24px;
  min-height: 235px;
  color: white;
  background: linear-gradient(130deg, #0b183c, #254ca3);
}
.card:hover {
  text-decoration: none;
  color: white;
}
.card h3 {
  font-size: 2rem;
  line-height: 1.07;
  margin-bottom: 8px;
}
.card span {
  display: inline-block;
  border: 1px solid;
  border-radius: 24px;
  padding: 0 15px;
  margin-top: 18px;
  font-size: 1.25rem;
}
.card:hover span, .card:focus-visible span {
  background: white;
  color: #12214a;
}
.trade svg, .memo img {
  position: absolute;
  z-index: -1;
  box-shadow: 0 10px 24px #14123742;
}
.trade svg {
  width: 87%;
  right: -17%;
  bottom: -6%;
  background: #071731;
  border: 5px solid #354971;
  border-radius: 12px;
  transform: rotate(-12deg);
}
.memo {
  background: linear-gradient(115deg, #ae352e, #fa755e 63%, #ffbc90);
}
.memo img {
  width: 46%;
  height: 105%;
  right: 2%;
  top: 14%;
  object-fit: cover;
  border: 5px solid #222;
  border-radius: 25px;
  transform: rotate(12deg);
}
.intro {
  grid-template-columns: 1fr repeat(3, auto);
  align-items: center;
  margin-top: 36px;
  border-top: 1px solid var(--border-strong);
  padding-top: 26px;
}
.intro h2 { font-size: 1.22rem; }
.intro p { margin-top: 6px; }
.stat {
  text-align: center;
  color: var(--text-muted);
  font-size: .87rem;
  padding: 8px;
}
.stat strong {
  display: block;
  font-size: 2.4rem;
  line-height: 1.25;
  color: var(--accent);
}
@media (max-width: 980px) {
  .showcase { grid-template-columns: 1fr; }
  .profile { border: none; min-height: 0; }
  .profile img { width: min(34%, 150px); }
  .intro { grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .intro > div { grid-column: 1 / -1; }
  .stat { padding: 0; }
}
@media (max-width: 660px) {
  .cards { grid-template-columns: 1fr; }
  .card { min-height: 205px; }
  .trade svg { max-width: 310px; right: -45px; bottom: -35px; }
  .memo img { max-width: 160px; right: 4%; }
  .role { font-size: 1.35rem; }
  .tech { font-size: .9rem; }
}
@media print {
  .featured { display: none; }
  .hero { background: none; }
  .intro { margin-top: 12px; padding-top: 12px; }
}
</style>
