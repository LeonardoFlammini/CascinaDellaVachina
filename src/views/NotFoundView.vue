<template>
  <section class="not-found">
    <div class="text">
      <p class="code">404</p>
      <h1>Qui il cancello è chiuso</h1>
      <p>La pagina che cerchi non esiste o è stata spostata.</p>
      <div class="actions">
        <router-link to="/" class="button primary">Torna alla home</router-link>
        <router-link to="/camere" class="button">Vedi le camere</router-link>
      </div>
    </div>
    <img :src="img('location/cancello-chiuso')" alt="Il cancello chiuso della Cascina della Vachina">
  </section>
</template>

<script setup>
import { img } from '@/utils/images'
</script>

<style scoped>
.not-found {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 0.5rem;
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 1.5rem auto 0;
  padding: 0.5rem;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-2xl);
}

.text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 2rem;
  text-align: left;
}

.code {
  margin: 0;
  font-size: clamp(5rem, 12vw, 9rem);
  font-weight: 700;
  line-height: 1;
  color: var(--color-primary);
}

h1 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.button {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 1.5rem;
  background: var(--color-bg-tertiary);
  color: var(--color-bg-dark);
  border-radius: var(--radius-md);
  font-weight: 600;
}

.button:hover {
  background: var(--color-border);
  color: var(--color-bg-dark);
}

.button.primary {
  background: var(--color-primary-dark);
  color: white;
}

.button.primary:hover {
  background: var(--color-primary-darker);
}

img {
  width: 100%;
  height: 100%;
  min-height: 420px;
  object-fit: cover;
  border-radius: calc(var(--radius-2xl) - 0.5rem);
}

@media (max-width: 768px) {
  .not-found {
    grid-template-columns: 1fr;
  }

  img {
    order: -1;
    min-height: 0;
    aspect-ratio: 4 / 3;
  }

  .text {
    align-items: center;
    text-align: center;
    padding: 1.5rem 1rem;
  }

  .actions {
    justify-content: center;
  }
}
</style>
