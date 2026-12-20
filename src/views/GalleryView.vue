<template>
  <div class="gallery">
    <div class="page-header">
      <h1>Galleria Fotografica</h1>
      <p>Scopri la bellezza della nostra struttura</p>
    </div>

    <div class="container">
      <!-- Category Filters -->
      <div class="filters">
        <button 
          v-for="category in categories" 
          :key="category"
          type="button"
          :aria-pressed="selectedCategory === category"
          @click="selectedCategory = category"
          :class="['filter-btn', { active: selectedCategory === category }]"
        >
          {{ category }}
        </button>
      </div>

      <!-- Gallery Grid -->
      <div class="gallery-grid" :class="{ loading: !ready }">
        <div 
          v-for="(image, index) in filteredImages" 
          :key="image.url"
          class="gallery-item"
          @click="openLightbox(index)"
        >
          <LazyImg :src="image.url" :alt="image.title" :hold="!ready" @loaded="loadedCount++" />
          <div class="image-overlay">
            <span class="image-title">{{ image.title }}</span>
          </div>
        </div>
      </div>

      <Lightbox
        v-if="lightboxIndex !== null"
        v-model:index="lightboxIndex"
        :images="lightboxImages"
        @close="lightboxIndex = null"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { siteConfig } from '@/config/siteConfig'
import LazyImg from '@/components/LazyImg.vue'
import Lightbox from '@/components/Lightbox.vue'

const selectedCategory = ref('')

// Carica dinamicamente tutte le immagini da public/images e sottocartelle
const imageModules = import.meta.glob('/public/images/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

// Processa le immagini ed evita duplicati
const loadImages = () => {
  const processedImages = []
  const seenFilenames = new Set() // Per tracciare i duplicati
  const foundCategories = new Set() // Categorie trovate dinamicamente
  
  for (const [path, url] of Object.entries(imageModules)) {
    // Escludi immagini dalla cartella 'hero'
    if (path.includes('/hero/')) {
      continue
    }
    
    // Estrai il nome del file
    const filename = path.split('/').pop()
    
    // Salta se è un duplicato
    if (seenFilenames.has(filename)) {
      continue
    }
    seenFilenames.add(filename)
    
    // Estrai categoria dal path (es: /public/images/rooms/chiara/1.jpg -> "rooms")
    const pathParts = path.replace('/public/images/', '').split('/')
    let category = 'Generale'
    let title = filename.replace(/\.\w+$/, '') // Nome file senza estensione
    
    if (pathParts.length > 1) {
      // Ha sottocartelle
      const folder = pathParts[0]
      
      // Mappa nomi cartelle a categorie user-friendly
      const categoryMap = {
        'rooms': 'Camere',
        'exterior': 'Esterni',
        'breakfast': 'Colazione',
        'structure': 'Struttura',
        'services': 'Servizi'
      }
      
      category = categoryMap[folder] || folder.charAt(0).toUpperCase() + folder.slice(1)
      
      // Se è una sottocartella di rooms, usa il nome della camera come titolo
      if (folder === 'rooms' && pathParts.length > 2) {
        const roomName = pathParts[1].charAt(0).toUpperCase() + pathParts[1].slice(1)
        title = `Camera ${roomName}`
      }
    }
    
    foundCategories.add(category)
    
    processedImages.push({
      url: url,
      title: title,
      category: category,
      filename: filename
    })
  }
  
  // Ordina le immagini per categoria (secondo ordine config) e poi per filename
  const sortedImages = processedImages.sort((a, b) => {
    const orderA = siteConfig.galleryCategories.indexOf(a.category)
    const orderB = siteConfig.galleryCategories.indexOf(b.category)
    
    if (orderA !== orderB) {
      return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB)
    }
    return a.filename.localeCompare(b.filename, undefined, { numeric: true })
  })
  
  // Ordina le categorie secondo l'ordine definito in siteConfig
  const sortedCategories = Array.from(foundCategories).sort((a, b) => {
    const orderA = siteConfig.galleryCategories.indexOf(a)
    const orderB = siteConfig.galleryCategories.indexOf(b)
    return (orderA === -1 ? 999 : orderA) - (orderB === -1 ? 999 : orderB)
  })
  
  return {
    images: sortedImages,
    categories: sortedCategories
  }
}

const { images: loadedImages, categories: loadedCategories } = loadImages()
const images = ref(loadedImages)
const categories = ref(loadedCategories)

// Imposta la prima categoria come default
if (loadedCategories.length > 0) {
  selectedCategory.value = loadedCategories[0]
}

const filteredImages = computed(() => {
  return images.value.filter(img => img.category === selectedCategory.value)
})

// Skeleton finché tutte le immagini della tab selezionata sono caricate
const loadedCount = ref(0)
const delayDone = ref(!import.meta.env.DEV)
const ready = computed(() => delayDone.value && loadedCount.value >= filteredImages.value.length)

// Solo in sviluppo (npm run dev): ritardo artificiale per vedere sempre lo skeleton
watch(selectedCategory, () => { loadedCount.value = 0 })
if (import.meta.env.DEV) {
  const DEV_DELAY_MS = 2000
  const startDelay = () => {
    delayDone.value = false
    setTimeout(() => { delayDone.value = true }, DEV_DELAY_MS)
  }
  startDelay()
  watch(selectedCategory, startDelay)
}

const lightboxIndex = ref(null)
const lightboxImages = computed(() => filteredImages.value.map((img) => ({ src: img.url, caption: img.title })))

const openLightbox = (index) => {
  lightboxIndex.value = index
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url('/images/gallery/lago-lungo-pontile.jpeg') center/cover;
  color: white;
  text-align: center;
  padding: 5rem 20px;
}

.page-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: white;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);
  font-weight: 700;
}

.page-header p {
  font-size: 1.3rem;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.6);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 4rem 20px;
}

.filters {
  display: flex;
  justify-content: center;
  gap: 4px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto 3rem;
  padding: 6px;
  flex-wrap: wrap;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-lg);
}

.filter-btn {
  min-height: 44px;
  padding: 0 1.5rem;
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  border-radius: calc(var(--radius-lg) - 6px);
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
  font-weight: 500;
}

.filter-btn:hover {
  background: var(--color-bg-primary);
}

.filter-btn.active {
  background-color: var(--color-primary-dark);
  color: white;
}

.gallery-grid {
  column-count: 3;
  column-gap: 1.5rem;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  cursor: pointer;
  break-inside: avoid;
  margin-bottom: 1.5rem;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.gallery-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.gallery-grid.loading .gallery-item {
  pointer-events: none;
}

.gallery-item :deep(img) {
  transition: transform 0.3s;
}

.gallery-item:hover :deep(img) {
  transform: scale(1.1);
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 2rem 1rem 1rem;
  opacity: 0;
  transition: opacity 0.3s;
}

.gallery-item:hover .image-overlay {
  opacity: 1;
}

.image-title {
  color: white;
  font-weight: 500;
}

@media (max-width: 1024px) {
  .gallery-grid {
    column-count: 2;
    column-gap: 1rem;
  }
  
  .gallery-item {
    margin-bottom: 1rem;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .page-header p {
    font-size: 1.1rem;
  }
  
  .gallery-grid {
    column-count: 1;
    column-gap: 0;
  }
  
  .gallery-item {
    margin-bottom: 1rem;
  }
  
}
</style>
