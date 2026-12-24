<template>
  <div class="reviews">
    <PageHeader title="Cosa dicono i nostri ospiti" image="location/sala-colazioni-vista-frontale" />

    <div class="intro"><p>
      Qui trovate i punteggi che gli ospiti ci hanno dato su Google, Tripadvisor e Booking.com, con alcune delle loro parole.
      Le recensioni complete restano sulle piattaforme, dove potete leggerle tutte.
    </p></div>

    <section class="platforms" aria-label="Punteggi sulle piattaforme">
      <article v-for="p in platforms" :key="p.id" class="platform">
        <h2>{{ p.name }}</h2>
        <p v-if="p.score" class="score">
          <strong>{{ p.score }}</strong><span>/{{ p.scale }}</span>
        </p>
        <p v-if="p.count" class="count">{{ p.count }} recensioni</p>
        <a :href="p.url" target="_blank" rel="noopener" class="more">
          Leggi le recensioni su {{ p.name }} <span aria-hidden="true">→</span>
        </a>
      </article>
    </section>

    <section v-if="siteConfig.reviews.quotes.length" class="quotes" aria-labelledby="quotes-title">
      <h2 id="quotes-title">Dalle recensioni</h2>
      <p class="note">Una selezione di recensioni positive, riportate come sono state scritte.</p>
      <figure v-for="q in siteConfig.reviews.quotes" :key="q.text" class="quote">
        <blockquote>{{ q.text }}</blockquote>
        <figcaption>{{ q.author }}, su {{ q.platform }}<template v-if="q.date">, {{ q.date }}</template></figcaption>
      </figure>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import { siteConfig } from '@/config/siteConfig'

// Gli indirizzi di Tripadvisor e Booking sono già altrove nella configurazione
const urls = { tripadvisor: siteConfig.social.tripadvisor.url, booking: siteConfig.booking.url }
const platforms = siteConfig.reviews.platforms.map((p) => ({ ...p, url: p.url ?? urls[p.id] }))
</script>

<style scoped>
.intro,
.platforms,
.quotes {
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  text-align: left;
}

.intro {
  margin-top: 2rem;
  font-size: var(--font-size-lg);
}

.intro p {
  max-width: 62ch;
}

.platforms {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.platform,
.quote {
  padding: 1.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.platform h2 {
  margin-bottom: 0.5rem;
  font-size: var(--font-size-2xl);
  color: inherit;
}

.score strong {
  font-size: 2.5rem;
  line-height: 1;
}

.score span,
.count {
  color: var(--color-text-secondary);
}

.more {
  display: inline-block;
  margin-top: 1rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  text-decoration: none;
}

.more:hover,
.more:focus-visible {
  text-decoration: underline;
}

.quotes {
  display: grid;
  gap: 0.75rem;
  margin-bottom: 3rem;
}

.quotes h2 {
  margin: 1.5rem 0 0;
}

.note {
  margin: 0;
}

.quote {
  margin: 0;
}

blockquote {
  margin: 0 0 0.75rem;
  font-size: var(--font-size-lg);
}

figcaption {
  font-weight: 600;
}

@media (max-width: 768px) {
  .platforms {
    grid-template-columns: 1fr;
  }
}
</style>
