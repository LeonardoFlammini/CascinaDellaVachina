<template>
  <div class="rooms">
    <PageHeader title="Le Nostre Camere" image="/images/rooms/francesco/camera-francesco-letto.jpeg" />

    <div class="rooms-grid">
      <router-link 
        v-for="room in rooms" 
        :key="room.slug" 
        :id="room.slug"
        :to="`/camere/${room.slug}`"
        class="room-card-link"
      >
        <article class="room-card">
          <div class="room-image">
            <LazyImg :src="room.image" :alt="room.name" fill />
            <span class="price">Da <strong>{{ room.price }}€</strong>/notte</span>
          </div>
          <div class="room-content">
            <h2>{{ room.name }}</h2>
            <p class="room-facts">{{ room.capacity }} persone · {{ room.beds }} · {{ room.bathroom }}</p>
            <p class="room-description">{{ room.summary }}</p>
            <ul class="room-amenities">
              <li v-for="amenity in room.cardAmenities" :key="amenity">{{ amenity }}</li>
            </ul>
            <span class="more">Scopri la camera <span aria-hidden="true">→</span></span>
          </div>
        </article>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import LazyImg from '@/components/LazyImg.vue'
import { rooms as allRooms } from '@/config/rooms'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

// Tornando da una camera, il focus torna sulla sua card (lo scroll lo fa il router)
const route = useRoute()
onMounted(() => {
  if (route.hash) document.getElementById(route.hash.slice(1))?.focus({ preventScroll: true })
})

// Carica tutte le immagini rooms tramite Vite (gestisce base URL e hash automaticamente)
const allRoomImages = import.meta.glob(
  '/public/images/rooms/**/*.{jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' }
)

function getRoomImage(filename) {
  const entry = Object.entries(allRoomImages).find(([path]) => path.endsWith(filename))
  return entry ? entry[1] : ''
}

const rooms = allRooms.map((room) => ({ ...room, image: getRoomImage(room.cover) }))
</script>

<style scoped>
.rooms-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.75rem;
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  text-align: left;
}

/* prima fila due camere grandi, poi tre */
.room-card-link {
  grid-column: span 2;
  scroll-margin-top: 150px; /* barra palette + header fisso */
  color: inherit;
  border-radius: var(--radius-2xl);
}

.room-card-link:nth-child(-n + 2) {
  grid-column: span 3;
}

.room-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
  transition: transform 0.3s, box-shadow 0.3s;
}

.room-card-link:hover .room-card {
  transform: translateY(-5px);
  box-shadow: var(--shadow-xl);
}

.room-image {
  position: relative;
  height: 260px;
  overflow: hidden;
  border-radius: calc(var(--radius-2xl) - 0.5rem);
}

.room-card-link:nth-child(-n + 2) .room-image {
  height: 340px;
}

.price {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.9);
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
}

.price strong {
  font-size: var(--font-size-xl);
  color: var(--color-primary-dark);
}

.room-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.25rem 1rem 0.75rem;
}

.room-content h2 {
  margin-bottom: 0.25rem;
  font-size: var(--font-size-2xl);
}

.room-content p {
  margin-bottom: 0.75rem;
}

.room-facts {
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.room-description {
  color: var(--color-text-tertiary);
}

.room-amenities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin-bottom: 1.25rem;
}

.room-amenities li {
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  font-size: var(--font-size-sm);
}

.more {
  margin-top: auto;
  font-weight: 600;
  color: var(--color-primary-dark);
}

@media (max-width: 1024px) {
  .room-card-link,
  .room-card-link:nth-child(-n + 2) {
    grid-column: span 3;
  }

  /* con un numero dispari, l'ultima riempie la riga */
  .room-card-link:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .room-image,
  .room-card-link:nth-child(-n + 2) .room-image {
    height: 260px;
  }
}

@media (max-width: 600px) {
  .room-card-link,
  .room-card-link:nth-child(-n + 2) {
    grid-column: 1 / -1;
  }

  .room-image,
  .room-card-link:nth-child(-n + 2) .room-image {
    height: 220px;
  }

  /* sul telefono bastano i dati essenziali, il resto è nella pagina camera */
  .room-description,
  .room-amenities {
    display: none;
  }
}
</style>
