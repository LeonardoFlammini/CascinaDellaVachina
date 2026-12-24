<template>
  <div class="services">
    <PageHeader title="I Nostri Servizi" image="location/area-relax" />

    <div class="services-grid">
      <article v-for="service in siteConfig.services" :key="service.id" :class="['card', `s${service.id}`]">
        <img v-if="photos[service.id]" :src="img(`location/${photos[service.id]}`)" alt="" loading="lazy">
        <div class="body">
          <h2>{{ service.title }}</h2>
          <p>{{ service.description }}</p>
          <ul v-if="service.details">
            <li v-for="detail in service.details" :key="detail">{{ detail }}</li>
          </ul>
          <router-link v-if="service.id === 6" to="/dove-siamo" class="more">Scopri i dintorni <span aria-hidden="true">→</span></router-link>
        </div>
      </article>
    </div>

    <section class="useful">
      <h2>Prima di partire</h2>
      <dl>
        <div>
          <dt>Check-in</dt>
          <dd><strong>{{ siteConfig.checkIn.from }} – {{ siteConfig.checkIn.to }}</strong>{{ siteConfig.checkIn.note }}</dd>
        </div>
        <div>
          <dt>Check-out</dt>
          <dd><strong>Entro le {{ siteConfig.checkOut.time }}</strong></dd>
        </div>
        <div>
          <dt>Cancellazione</dt>
          <dd>{{ siteConfig.policies.cancellation }}</dd>
        </div>
        <div>
          <dt>Animali</dt>
          <dd>{{ siteConfig.policies.pets.description }}</dd>
        </div>
        <div>
          <dt>Lingue parlate</dt>
          <dd>{{ siteConfig.languages.join(', ') }}</dd>
        </div>
      </dl>
      <router-link to="/contatti" class="book">Prenota il soggiorno</router-link>
    </section>
  </div>
</template>

<script setup>
import { img } from '@/utils/images'
import PageHeader from '@/components/PageHeader.vue'
import siteConfig from '@/config/siteConfig'

// foto in public/images/location, per id del servizio
const photos = {
  1: 'sala-colazioni-vista-frontale',
  4: 'area-giochi-vista-laterale'
}
</script>

<style scoped>
.services-grid,
.useful {
  max-width: 1200px;
  width: calc(100% - 2rem);
  margin: 0.75rem auto 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 0.75rem;
  text-align: left;
}

.card {
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 0.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.card img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: calc(var(--radius-2xl) - 0.5rem);
}

.body {
  padding: 1.5rem;
}

.card h2 {
  margin-bottom: 0.25rem;
  font-size: var(--font-size-2xl);
  color: inherit;
}

.card p {
  margin-bottom: 1rem;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
}

li {
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

/* colazione: foto e testo affiancati */
.s1 {
  grid-column: 1 / -1;
  flex-direction: row;
}

.s1 img {
  width: 55%;
  height: auto;
  min-height: 360px;
}

.s1 .body {
  flex: 1;
  align-self: center;
}

.s2,
.s3 {
  grid-column: span 6;
}

.s4 {
  grid-column: span 7;
}

.s5 {
  grid-column: span 5;
  justify-content: center;
  background: var(--color-bg-dark);
  color: white;
}

.s5 li {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.s3 {
  background: var(--color-accent);
  color: var(--color-bg-dark);
}

.s6 {
  grid-column: 1 / -1;
  background: var(--color-bg-tertiary);
}

.more {
  display: inline-block;
  margin-top: 1.25rem;
  font-weight: 600;
  color: var(--color-primary-dark);
}

.useful {
  padding: 2rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-2xl);
  text-align: left;
}

.useful h2 {
  margin-bottom: 1.5rem;
  font-size: var(--font-size-2xl);
}

dl {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
}

dt {
  margin-bottom: 0.25rem;
  color: var(--color-primary-dark);
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

dd strong {
  display: block;
  font-size: var(--font-size-xl);
  color: var(--color-text-primary);
}

.book {
  display: inline-block;
  margin-top: 2rem;
  padding: 0.875rem 1.5rem;
  border-radius: var(--radius-md);
  background: var(--color-primary-dark);
  color: white;
  font-weight: 600;
}

.book:hover {
  background: var(--color-primary-darker);
  color: white;
}

@media (max-width: 900px) {
  .card,
  .s4,
  .s5 {
    grid-column: 1 / -1;
  }

  .s1 {
    flex-direction: column;
  }

  .s1 img {
    width: 100%;
    height: 260px;
    min-height: 0;
  }

  .card img {
    height: 200px;
  }

  .body {
    padding: 1.25rem 1rem;
  }

  .useful {
    padding: 1.5rem 1.25rem;
  }

  dl {
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  .book {
    display: block;
    text-align: center;
  }
}

/* parcheggio e Wi-Fi affiancati da tablet in su */
@media (min-width: 601px) and (max-width: 900px) {
  .s2,
  .s3 {
    grid-column: span 6;
  }
}
</style>
