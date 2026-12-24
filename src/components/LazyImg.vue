<template>
  <div class="lazy-img" :class="{ loaded: shown, fill }">
    <div v-if="!shown" class="skeleton"></div>
    <img
      ref="imgEl"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      @load="loaded = true"
      @error="loaded = true"
    >
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

// fill: l'immagine riempie il contenitore (card camere); altrimenti ha altezza naturale (masonry)
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  fill: { type: Boolean, default: false },
  // hold: tiene lo skeleton anche a immagine caricata (per rivelare un gruppo di immagini insieme)
  hold: { type: Boolean, default: false }
})
const emit = defineEmits(['loaded'])

const loaded = ref(false)
const shown = computed(() => loaded.value && !props.hold)
watch(loaded, (v) => v && emit('loaded'))
const imgEl = ref(null)

// Immagine già in cache: l'evento load potrebbe essere già passato
onMounted(() => {
  if (imgEl.value?.complete && imgEl.value.naturalWidth) loaded.value = true
})
</script>

<style scoped>
.lazy-img {
  position: relative;
  width: 100%;
}

.lazy-img.fill {
  height: 100%;
}

/* Finché non carica, nel masonry riserva spazio per lo skeleton */
.lazy-img:not(.fill):not(.loaded) {
  aspect-ratio: 4 / 3;
}

.skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    var(--color-bg-tertiary) 25%,
    var(--color-bg-secondary) 50%,
    var(--color-bg-tertiary) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}

img {
  display: block;
  width: 100%;
  opacity: 0;
  transition: opacity 0.4s;
}

.lazy-img.fill img {
  height: 100%;
  object-fit: cover;
}

.lazy-img:not(.fill):not(.loaded) img {
  position: absolute;
  inset: 0;
  height: 100%;
}

.lazy-img.loaded img {
  opacity: 1;
}

@keyframes shimmer {
  to { background-position: -200% 0; }
}
</style>
