<template>
  <!-- voti delle piattaforme: tutta la striscia porta alle recensioni -->
  <router-link to="/recensioni" class="reviews-strip">
    <span v-for="p in scores" :key="p.id" class="vote">
      <PlatformLogo :id="p.id" />
      <span><strong>{{ p.score }}</strong>/{{ p.scale }}<small>{{ p.name }}</small></span>
    </span>
    <span class="read">Leggi le recensioni <span aria-hidden="true">→</span></span>
  </router-link>
</template>

<script setup>
import PlatformLogo from '@/components/PlatformLogo.vue'
import { siteConfig } from '@/config/siteConfig'

const scores = siteConfig.reviews.platforms.filter((p) => p.score)
</script>

<style scoped>
.reviews-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  text-align: left;
}

.reviews-strip:hover {
  color: var(--color-text-primary);
}

.vote {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  line-height: 1.3;
}

.vote strong {
  font-size: var(--font-size-2xl);
}

.vote small {
  display: block;
  color: var(--color-text-tertiary);
}

.read {
  color: var(--color-primary-dark);
  font-weight: 600;
}

@media (hover: hover) {
  .reviews-strip {
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .reviews-strip:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
}

@media (max-width: 600px) {
  /* tre colonne uguali: simbolo, voto e nome uno sotto l'altro */
  .reviews-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem 0;
    padding: 1.25rem 0.75rem 0.75rem;
  }

  .vote {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .vote + .vote {
    border-left: 1px solid var(--color-border);
  }

  .vote small {
    font-size: var(--font-size-sm);
  }

  .read {
    grid-column: 1 / -1;
    padding: 0.75rem;
    border-radius: var(--radius-md);
    background: var(--color-bg-primary);
    font-size: var(--font-size-sm);
    text-align: center;
  }
}
</style>
