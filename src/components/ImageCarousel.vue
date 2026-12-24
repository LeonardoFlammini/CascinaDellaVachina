<template>
  <section class="carousel" aria-roledescription="carousel" :aria-label="label">
    <div class="stage">
      <div
        ref="track"
        class="track"
        tabindex="0"
        role="group"
        aria-label="Foto"
        @scroll.passive="onScroll"
        @pointerdown="pending = null"
        @wheel.passive="pending = null"
        @keydown="pending = null"
      >
        <div
          v-for="(image, index) in images"
          :key="image.src"
          class="slide"
          role="group"
          aria-roledescription="slide"
          :aria-label="`${index + 1} di ${images.length}`"
        >
          <button type="button" class="zoom" :aria-label="`Apri a schermo intero: ${image.alt}`" @click="zoomed = index">
            <LazyImg :src="image.src" :alt="image.alt" fill />
          </button>
        </div>
      </div>

      <template v-if="images.length > 1">
        <button type="button" class="arrow prev" aria-label="Foto precedente" @click="go(current - 1)">&lsaquo;</button>
        <button type="button" class="arrow next" aria-label="Foto successiva" @click="go(current + 1)">&rsaquo;</button>
      </template>
      <slot />
    </div>

    <p class="visually-hidden" aria-live="polite">Foto {{ current + 1 }} di {{ images.length }}</p>

    <div v-if="images.length > 1" ref="thumbs" class="thumbs">
      <button
        v-for="(image, index) in images"
        :key="image.src"
        type="button"
        class="thumb"
        :aria-label="`Vai alla foto ${index + 1}`"
        :aria-current="index === current"
        @click="go(index)"
      >
        <img :src="image.src" alt="" loading="lazy" decoding="async">
      </button>
    </div>

    <Lightbox
      v-if="zoomed !== null"
      v-model:index="zoomed"
      :images="lightboxImages"
      @close="closeZoom"
    />
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import LazyImg from '@/components/LazyImg.vue'
import Lightbox from '@/components/Lightbox.vue'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, alt }]
  label: { type: String, required: true }
})

const track = ref(null)
const current = ref(0)
const thumbs = ref(null)

// Tiene visibile la miniatura attiva senza far scorrere la pagina (scrollIntoView lo farebbe)
watch(current, (index) => {
  const thumb = thumbs.value?.children[index]
  if (thumb) thumbs.value.scrollTo({ left: thumb.offsetLeft - (thumbs.value.clientWidth - thumb.offsetWidth) / 2 })
})
// Destinazione di un click: durante lo scorrimento animato i pallini non devono rincorrerlo
let pending = null

// shortcut: dall'ultima foto si riavvolge fino alla prima; per un loop senza salto serve riordinare le slide
const go = (index) => {
  const count = props.images.length
  current.value = pending = (index + count) % count
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.value.scrollTo({ left: pending * track.value.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
}

const zoomed = ref(null)
const lightboxImages = computed(() => props.images.map((img, i) => ({ src: img.src, caption: `${props.label} (${i + 1}/${props.images.length})` })))

// Alla chiusura il carosello si allinea all'ultima foto vista
const closeZoom = () => {
  go(zoomed.value)
  zoomed.value = null
}

const onScroll = () => {
  const { scrollLeft, clientWidth } = track.value
  const index = Math.round(scrollLeft / clientWidth)
  if (pending === null) current.value = index
  else if (Math.abs(scrollLeft - pending * clientWidth) < 2) pending = null
}
</script>

<style scoped>
.stage {
  position: relative;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  background: var(--color-bg-dark);
}

.track {
  display: flex;
  height: clamp(260px, 60vw, 600px);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.slide {
  flex: 0 0 100%;
  scroll-snap-align: center;
}

.zoom {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: zoom-in;
}

.zoom:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: -3px;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: var(--color-bg-dark);
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
}

.prev { left: 1rem; }
.next { right: 1rem; }

.thumbs {
  position: relative;
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding: 1rem 4px 4px;
}

.thumb {
  flex: 0 0 auto;
  width: 96px;
  height: 72px;
  padding: 0;
  border: 3px solid transparent;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-tertiary);
  opacity: 0.6;
  cursor: pointer;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb[aria-current="true"] {
  border-color: var(--color-primary);
  opacity: 1;
}

.track:focus-visible,
.arrow:focus-visible,
.thumb:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: -3px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
