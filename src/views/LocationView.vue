<template>
  <div class="location">
    <PageHeader title="Dove Siamo" image="gallery/vista-poggio-bustone" />

    <section class="arrive" aria-labelledby="arrive-title">
      <h2 id="arrive-title" class="sr-only">Come raggiungerci</h2>

      <div class="map">
        <!-- La mappa carica solo dopo il consenso -->
        <div v-if="!mapsConsent" class="consent">
          <h3>Mappa Google Maps</h3>
          <p>Per vederla servono i cookie di terze parti di Google, che potrebbe raccogliere dati di navigazione.</p>
          <button type="button" class="button primary" @click="acceptMaps">Accetta e carica la mappa</button>
          <router-link to="/privacy-policy">Privacy Policy</router-link>
        </div>
        <iframe
          v-else
          :src="siteConfig.address.mapEmbedUrl"
          title="Mappa: Cascina della Vachina"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      </div>

      <div class="route">
        <div class="address">
          <p class="label">Ci trovi qui</p>
          <p class="street">{{ siteConfig.address.street }}</p>
          <p>{{ siteConfig.address.postalCode }} {{ siteConfig.address.city }} ({{ siteConfig.address.province }})</p>
          <a :href="mapsLink" target="_blank" rel="noopener" class="button primary">Apri in Google Maps</a>
        </div>
        <div class="way">
          <p class="label">In auto</p>
          <p>{{ siteConfig.directions.byCar }}</p>
        </div>
        <div class="way">
          <p class="label">In treno</p>
          <p>{{ siteConfig.directions.byTrain }}</p>
        </div>
      </div>
    </section>

    <section class="around" aria-labelledby="around-title">
      <h2 id="around-title">Nei dintorni</h2>
      <div class="places">
        <article v-for="place in siteConfig.attractions" :key="place.id" :class="['place', { photo: photos[place.id] }]">
          <img v-if="photos[place.id]" :src="img(`gallery/${photos[place.id]}`)" alt="" loading="lazy">
          <div>
            <p class="km">{{ place.distance }}</p>
            <h3>{{ place.name }}</h3>
            <p>{{ place.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="services-near" aria-labelledby="near-title">
      <h2 id="near-title">Tutto a portata</h2>
      <dl>
        <div v-for="item in siteConfig.distances" :key="item.place">
          <dt>{{ item.place }}</dt>
          <dd>{{ item.distance }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<script setup>
import { img } from '@/utils/images'
import PageHeader from '@/components/PageHeader.vue'
import { ref, onMounted } from 'vue'
import { siteConfig } from '@/config/siteConfig'

const mapsConsent = ref(false)

// Controlla se l'utente ha già dato il consenso
onMounted(() => {
  const consent = localStorage.getItem('googleMapsConsent')
  if (consent === 'true') {
    mapsConsent.value = true
  }
})

const acceptMaps = () => {
  localStorage.setItem('googleMapsConsent', 'true')
  localStorage.setItem('googleMapsConsentDate', new Date().toISOString())
  mapsConsent.value = true
}

// foto in public/images/gallery, per id dell'attrazione
const photos = {
  3: 'prati-san-giacomo',
  5: 'lago-lungo'
}

// link semplice: nessun contenuto di Google viene caricato prima del clic
const { lat, lng } = siteConfig.address.coordinates
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
</script>

<style scoped>
.arrive,
.around,
.services-near {
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  text-align: left;
}

.arrive {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 0.75rem;
}

.map {
  min-height: 460px;
  overflow: hidden;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-tertiary);
}

iframe {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  border: 0;
}

.consent {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 100%;
  min-height: inherit;
  padding: 2rem;
  text-align: center;
}

.consent p {
  max-width: 420px;
}

.route {
  display: grid;
  grid-template-rows: auto 1fr 1fr;
  gap: 0.75rem;
}

.address,
.way {
  padding: 1.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.address {
  background: var(--color-bg-dark);
  color: white;
}

.route p {
  margin: 0;
}

.route .label {
  margin-bottom: 0.25rem;
  color: var(--color-primary-dark);
  font-size: var(--font-size-sm);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.route .address .label {
  color: var(--color-primary-light);
}

.street {
  font-size: var(--font-size-xl);
  font-weight: 600;
}

.button {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 1.5rem;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
}

.button.primary {
  background: var(--color-primary-dark);
  color: white;
}

.button.primary:hover {
  background: var(--color-primary-darker);
  color: white;
}

.address .button {
  margin-top: 1rem;
}

.around,
.services-near {
  margin-top: 3rem;
}

h2 {
  margin-bottom: 1rem;
  font-size: var(--font-size-3xl);
}

.places {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 0.75rem;
}

.place {
  grid-column: span 3;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.place p {
  margin: 0;
}

.place h3 {
  margin-bottom: 0.25rem;
  font-size: var(--font-size-xl);
  color: inherit;
}

.km {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-primary-dark);
}

.place:not(.photo) {
  justify-content: flex-start;
}

.consent a {
  color: var(--color-primary-dark);
}

/* le due foto aprono il mosaico */
.place.photo {
  position: relative;
  order: -1;
  grid-column: span 6;
  min-height: 300px;
  overflow: hidden;
  background: var(--color-bg-dark);
  color: white;
}

.place.photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.place.photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 25%, rgba(0, 0, 0, 0.8));
}

.place.photo div {
  position: relative;
  z-index: 1;
}

.place.photo .km {
  color: white;
}

dl {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.75rem;
}

dl div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  padding: 1.25rem;
  border-radius: var(--radius-xl);
  background: var(--color-bg-tertiary);
}

dt {
  font-size: var(--font-size-sm);
  line-height: 1.4;
}

dd {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text-primary);
}

@media (max-width: 900px) {
  .arrive {
    grid-template-columns: 1fr;
  }

  .map {
    min-height: 340px;
  }

  .route {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
  }

  .address {
    grid-column: 1 / -1;
  }

  .place {
    grid-column: span 6;
  }

  dl {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 600px) {
  .place {
    padding: 1.1rem;
  }

  .place.photo {
    grid-column: 1 / -1;
    min-height: 220px;
  }

  .km {
    font-size: var(--font-size-2xl);
  }

  .place h3 {
    font-size: var(--font-size-base);
  }

  .place p:last-child,
  .way p:last-child {
    font-size: var(--font-size-sm);
  }

  .route .way,
  dl div {
    padding: 1rem;
  }

  dd {
    font-size: var(--font-size-xl);
  }
}
</style>
