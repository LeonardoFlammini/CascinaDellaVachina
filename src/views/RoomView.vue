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
          <section class="section">
            <h2>Descrizione</h2>
            <p>{{ room.description }}</p>
          </section>

          <section class="section">
            <h2>Caratteristiche</h2>
            <div class="features-grid">
              <div v-for="feature in room.features" :key="feature.label" class="feature-item">
                <span class="icon">{{ feature.icon }}</span>
                <div>
                  <strong>{{ feature.label }}</strong>
                  <p>{{ feature.value }}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="section">
            <h2>Servizi</h2>
            <div class="amenities-list">
              <span v-for="amenity in room.amenities" :key="amenity" class="amenity">{{ amenity }}</span>
            </div>
          </section>

          <section class="section">
            <h2>Informazioni utili</h2>
            <div class="info-boxes">
              <div class="info-box">
                <h3>Check-in</h3>
                <p>Dalle {{ siteConfig.checkIn.from }} alle {{ siteConfig.checkIn.to }}</p>
              </div>
              <div class="info-box">
                <h3>Check-out</h3>
                <p>Entro le {{ siteConfig.checkOut.time }}</p>
              </div>
              <div class="info-box">
                <h3>Colazione</h3>
                <p>Inclusa nel prezzo (8:00-10:00)</p>
              </div>
            </div>
          </section>
        </div>

        <aside class="booking-sidebar">
          <div class="price-card">
            <div class="price-header">
              <span class="price-label">Da</span>
              <span class="price-amount">{{ room.price }}€</span>
              <span class="price-period">per notte</span>
            </div>
            <router-link to="/contatti" class="btn-book-now">Prenota ora</router-link>
            <div class="price-info">
              <p>✓ Colazione inclusa</p>
              <p>✓ Wi-Fi gratuito</p>
              <p>✓ {{ siteConfig.policies.cancellation }}</p>
            </div>
          </div>

          <div class="contact-card">
            <h3>Hai domande?</h3>
            <p>Contattaci per maggiori informazioni</p>
            <router-link to="/contatti" class="btn-contact">Contattaci</router-link>
          </div>
        </aside>
      </div>

      <section class="section back-section">
        <router-link :to="{ path: '/camere', hash: `#${room.slug}` }" class="btn-back">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          Torna alle camere
        </router-link>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ImageCarousel from '@/components/ImageCarousel.vue'
import siteConfig from '@/config/siteConfig'
import { rooms } from '@/config/rooms'

const props = defineProps({ slug: { type: String, required: true } })

const imageModules = import.meta.glob('/public/images/rooms/*/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

const room = computed(() => rooms.find((r) => r.slug === props.slug))

// Le foto della cartella della camera: prima il letto, poi per numero nel nome file
const roomImages = computed(() =>
  Object.entries(imageModules)
    .filter(([path]) => path.includes(`/rooms/${props.slug}/`))
    .map(([path, url]) => {
      const filename = path.split('/').pop()
      return {
        src: url,
        alt: `${room.value.name} - ${filename}`,
        // La foto del letto apre il carosello
        order: filename === `camera-${props.slug}-letto.jpeg` ? 0 : parseInt(filename.match(/\d+/)?.[0] || '999')
      }
    })
    .sort((a, b) => a.order - b.order)
)
</script>

<style scoped>

.gallery-section {
  margin-bottom: 3rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 20px;
}

/* Freccia indietro e nome camera stanno sopra la foto */
.room-detail > .container {
  padding-top: 1.5rem;
}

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
  grid-template-columns: 1fr 350px;
  gap: 3rem;
  margin-bottom: 3rem;
}

.room-info {
  flex: 1;
}

.section {
  margin-bottom: 3rem;
}

.section h2 {
  color: var(--color-text-primary);
  font-size: 2rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--color-primary);
}

.section p {
  color: var(--color-text-secondary);
  line-height: 1.8;
  font-size: 1.1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.feature-item {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
}

.feature-item .icon {
  font-size: 2rem;
}

.feature-item strong {
  color: var(--color-text-primary);
  display: block;
  margin-bottom: 0.3rem;
}

.feature-item p {
  color: var(--color-text-tertiary);
  margin: 0;
  font-size: 1rem;
}

.amenities-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.amenity {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  padding: 0.6rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-weight: 500;
}

.info-boxes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.info-box {
  background: var(--color-bg-secondary);
  padding: 1.5rem;
  border-radius: var(--radius-lg);
  text-align: center;
}

.info-box h3 {
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.info-box p {
  color: var(--color-text-tertiary);
  margin: 0;
  font-size: 1rem;
}

.booking-sidebar {
  position: sticky;
  top: 20px;
  height: fit-content;
}

.price-card {
  background: white;
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-lg);
  padding: 2rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.price-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.price-label {
  display: block;
  color: var(--color-text-tertiary);
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
}

.price-amount {
  display: block;
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1;
}

.price-period {
  display: block;
  color: var(--color-text-tertiary);
  font-size: 0.95rem;
  margin-top: 0.3rem;
}

.btn-book-now {
  display: block;
  width: 100%;
  padding: 1rem;
  background-color: var(--color-primary-dark);
  color: white;
  text-decoration: none;
  text-align: center;
  border-radius: var(--radius-lg);
  font-weight: 600;
  font-size: 1.1rem;
  transition: background-color 0.3s;
  margin-bottom: 1.5rem;
}

.btn-book-now:hover {
  background-color: var(--color-primary-darker);
}

.price-info {
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.price-info p {
  color: var(--color-text-secondary);
  margin: 0.5rem 0;
  font-size: 0.95rem;
}

.contact-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  text-align: center;
}

.contact-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.contact-card p {
  color: var(--color-text-tertiary);
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.btn-contact {
  display: inline-block;
  padding: 0.8rem 2rem;
  background-color: white;
  color: var(--color-primary-dark);
  text-decoration: none;
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-lg);
  font-weight: 600;
  transition: all 0.3s;
}

.btn-contact:hover {
  background-color: var(--color-primary-dark);
  color: white;
}

.back-section {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #eee;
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

@media (max-width: 968px) {
  .room-main {
    grid-template-columns: 1fr;
  }

  .booking-sidebar {
    position: static;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .info-boxes {
    grid-template-columns: 1fr;
  }
}
</style>
