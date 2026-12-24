<template>
  <div v-if="room" class="room-detail">
    <div class="container">
      <section class="gallery-section">
        <ImageCarousel :key="room.slug" :images="roomImages" :label="`Foto di ${room.name}`">
          <router-link :to="{ path: '/camere', hash: `#${room.slug}` }" class="back-arrow" aria-label="Torna alle camere">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          </router-link>
          <h1 class="room-name">{{ room.name }}</h1>
        </ImageCarousel>
      </section>
      <div class="room-main">
        <div class="room-info">
          <p class="tile intro">{{ room.description }}</p>

          <dl class="facts">
            <div v-for="feature in room.features" :key="feature.label" class="tile">
              <LineIcon :name="feature.label" class="badge" />
              <dt>{{ feature.label }}</dt>
              <dd>{{ feature.value }}</dd>
            </div>
          </dl>

          <section class="tile" aria-labelledby="amenities-title">
            <h2 id="amenities-title">In camera</h2>
            <ul class="amenities">
              <li v-for="amenity in room.amenities" :key="amenity"><LineIcon :name="amenity" />{{ amenity }}</li>
            </ul>
          </section>

          <section class="tile" aria-labelledby="stay-title">
            <h2 id="stay-title">Il tuo soggiorno</h2>
            <dl class="stay">
              <div>
                <LineIcon name="Check-in" class="badge" />
                <dt>Check-in</dt>
                <dd>{{ siteConfig.checkIn.from }} – {{ siteConfig.checkIn.to }}</dd>
              </div>
              <div>
                <LineIcon name="Check-out" class="badge" />
                <dt>Check-out</dt>
                <dd>entro le {{ siteConfig.checkOut.time }}</dd>
              </div>
              <div>
                <LineIcon name="Colazione" class="badge" />
                <dt>Colazione inclusa</dt>
                <dd>8:00 – 10:00</dd>
              </div>
            </dl>
          </section>
        </div>

        <aside class="booking-card" aria-label="Prenotazione">
          <p class="price">Da <strong>{{ room.price }}€</strong> per notte</p>
          <router-link to="/contatti" class="book">Prenota ora</router-link>
          <a :href="getWhatsAppLink(`Ciao, vorrei informazioni sulla ${room.name}`)" target="_blank" rel="noopener" class="ask">Chiedi su WhatsApp</a>
          <ul>
            <li><LineIcon name="Colazione" />Colazione inclusa</li>
            <li><LineIcon name="Wi-Fi gratuito" />Wi-Fi gratuito</li>
            <li><LineIcon name="calendar" />{{ siteConfig.policies.cancellation }}</li>
          </ul>
        </aside>
      </div>

      <ReviewsStrip class="room-reviews" />

      <div class="back-section">
        <router-link :to="{ path: '/camere', hash: `#${room.slug}` }" class="btn-back">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          Torna alle camere
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ImageCarousel from '@/components/ImageCarousel.vue'
import LineIcon from '@/components/LineIcon.vue'
import ReviewsStrip from '@/components/ReviewsStrip.vue'
import siteConfig, { getWhatsAppLink } from '@/config/siteConfig'
import { rooms } from '@/config/rooms'
import { images } from '@/utils/images'

const props = defineProps({ slug: { type: String, required: true } })

const room = computed(() => rooms.find((r) => r.slug === props.slug))

// Le foto della cartella della camera: prima il letto, poi per numero nel nome file
const roomImages = computed(() =>
  Object.entries(images)
    .filter(([key]) => key.startsWith(`rooms/${props.slug}/`))
    .map(([key, url]) => {
      const filename = key.split('/').pop()
      return {
        src: url,
        alt: `${room.value.name} - ${filename}`,
        // La foto del letto apre il carosello
        order: filename === `camera-${props.slug}-letto` ? 0 : parseInt(filename.match(/\d+/)?.[0] || '999')
      }
    })
    .sort((a, b) => a.order - b.order)
)
</script>

<style scoped>
.container {
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  padding: 0;
  text-align: left;
}

/* Freccia indietro e nome camera stanno sopra la foto */
.room-name,
.back-arrow {
  position: absolute;
  left: 1rem;
  z-index: 1;
  box-shadow: var(--shadow-lg);
}

.room-name {
  bottom: 1rem;
  max-width: calc(100% - 2rem);
  padding: 0.6rem 1.5rem;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  font-size: clamp(1.5rem, 4vw, 2.5rem);
}

.back-arrow {
  top: 1rem;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.9);
  color: var(--color-bg-dark);
  transition: background-color 0.2s, color 0.2s;
}

.back-arrow svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.back-arrow:hover {
  background: var(--color-primary-dark);
  color: white;
}

.back-arrow:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.room-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(240px, 30%);
  align-items: start;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.room-info {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
}

.tile {
  padding: 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.intro {
  margin: 0;
  color: var(--color-text-primary);
  font-size: var(--font-size-xl);
  line-height: 1.7;
}

h2 {
  margin-bottom: 1rem;
  font-size: var(--font-size-2xl);
}

dl,
dd,
ul {
  margin: 0;
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

dt {
  color: var(--color-text-tertiary);
  font-size: var(--font-size-sm);
}

dd {
  color: var(--color-text-primary);
  font-weight: 700;
  line-height: 1.4;
}

.amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.amenities li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  font-weight: 500;
}

.stay {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem 2rem;
}

/* la card resta in vista mentre si legge, sotto l'header */
.booking-card {
  position: sticky;
  top: 130px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-dark);
  color: white;
}

.price {
  margin: 0;
}

.price strong {
  display: block;
  font-size: var(--font-size-4xl, 3rem);
  line-height: 1.1;
}

.book,
.ask {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border-radius: var(--radius-md);
  font-weight: 600;
}

.book,
.book:hover {
  background: var(--color-primary-dark);
  color: white;
}

.book:hover {
  background: var(--color-primary-darker);
}

.ask {
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: white;
}

.ask:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.booking-card ul {
  padding: 0.75rem 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  font-size: var(--font-size-sm);
  line-height: 1.5;
  list-style: none;
}

.booking-card li {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  padding: 0.25rem 0;
}

.amenities svg {
  color: var(--color-primary-dark);
}

.booking-card li svg {
  color: var(--color-primary-light);
}

/* icona in un riquadro squircle, come i recapiti del sito */
.badge {
  box-sizing: content-box;
  display: block;
  margin-bottom: 0.625rem;
  padding: 10px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  color: var(--color-primary-dark);
}

.room-reviews {
  margin-top: 0.75rem;
}

.back-section {
  margin-top: 2rem;
  text-align: center;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0 1.5rem;
  background: var(--color-bg-tertiary);
  color: var(--color-bg-dark);
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: background-color 0.2s, color 0.2s;
}

.btn-back:hover {
  background-color: var(--color-primary-dark);
  color: white;
}

/* tablet: restano le due colonne, con riquadri più stretti */
@media (max-width: 900px) {
  .tile,
  .booking-card {
    padding: 1.25rem;
  }

  .facts {
    gap: 0.5rem;
  }

  .facts .tile {
    padding: 0.875rem 0.625rem;
  }

  .facts dd {
    font-size: var(--font-size-sm);
  }

  .intro {
    font-size: var(--font-size-base);
  }
}

@media (max-width: 700px) {
  .room-main {
    grid-template-columns: 1fr;
  }

  /* su telefono prezzo e prenotazione subito sotto le foto */
  .booking-card {
    position: static;
    order: -1;
  }

  .price strong {
    display: inline;
    font-size: var(--font-size-3xl);
  }
}
</style>
