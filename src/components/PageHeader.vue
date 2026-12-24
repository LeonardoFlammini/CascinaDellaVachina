<template>
  <header class="page-header">
    <img :src="img(image)" alt="">
    <h1>{{ title }}</h1>
  </header>
</template>

<script setup>
import { img } from '@/utils/images'
defineProps({
  title: { type: String, required: true },
  image: { type: String, required: true } // chiave senza estensione, es. 'hero/cancello-aperto'
})
</script>

<style scoped>
.page-header {
  position: relative;
  display: flex;
  align-items: flex-end;
  height: 200px;
  margin: 0.75rem 1rem 0;
  padding: 1rem;
  overflow: hidden;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-dark);
}

img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h1 {
  position: relative;
  padding: 0.5rem 1.5rem;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  text-align: left;
}

@media (max-width: 600px) {
  .page-header {
    height: 140px;
    padding: 0.75rem;
  }

  h1 {
    padding: 0.4rem 1rem;
  }
}
</style>
