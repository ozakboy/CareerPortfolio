<script setup lang="ts">
defineProps<{ title: string; caption: string }>()
</script>

<template>
  <h2 class="chapter">{{ title }}<small>{{ caption }}</small></h2>
</template>
