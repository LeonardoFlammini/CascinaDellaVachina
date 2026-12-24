<template>
  <!-- <dialog> modale: Esc, focus confinato e sfondo inerte li gestisce il browser -->
  <dialog
    ref="dialog"
    class="lightbox"
    aria-label="Foto a schermo intero"
    @close="emit('close')"
    @click.self="dialog.close()"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
  >
    <button type="button" class="close-btn" aria-label="Chiudi" @click="dialog.close()">&times;</button>
    <template v-if="images.length > 1">
      <button type="button" class="nav-btn prev" aria-label="Foto precedente" @click="step(-1)">&lsaquo;</button>
      <button type="button" class="nav-btn next" aria-label="Foto successiva" @click="step(1)">&rsaquo;</button>
    </template>
    <img :src="images[index].src" :alt="images[index].caption">
    <div class="lightbox-caption">{{ images[index].caption }}</div>
  </dialog>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, caption }]
  index: { type: Number, required: true }
})
const emit = defineEmits(['update:index', 'close'])

const dialog = ref(null)

const step = (delta) => {
  const count = props.images.length
  emit('update:index', (props.index + delta + count) % count)
}

onMounted(() => {
  dialog.value.showModal()
  document.body.style.overflow = 'hidden'
})
onBeforeUnmount(() => { document.body.style.overflow = '' })
</script>

<style scoped>
.lightbox {
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 2rem;
  border: none;
  background: rgba(0, 0, 0, 0.95);
}

.lightbox[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox img {
  max-width: 90%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-md);
}

.close-btn {
  position: absolute;
  top: 2rem;
  right: 2rem;
  background: none;
  border: none;
  color: white;
  font-size: 3rem;
  cursor: pointer;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s;
}

.close-btn:hover {
  transform: scale(1.2);
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  font-size: 3rem;
  cursor: pointer;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.3s;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.prev { left: 2rem; }
.next { right: 2rem; }

.lightbox-caption {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 1.2rem;
  white-space: nowrap;
  background: rgba(0, 0, 0, 0.7);
  padding: 1rem 2rem;
  border-radius: var(--radius-md);
}

@media (max-width: 768px) {
  .lightbox {
    padding: 0.5rem;
  }

  .lightbox img {
    max-width: 100%;
  }

  .nav-btn {
    width: 40px;
    height: 40px;
    font-size: 2rem;
  }

  .prev { left: 1rem; }
  .next { right: 1rem; }

  .close-btn {
    top: 1rem;
    right: 1rem;
    font-size: 2rem;
  }
}
</style>
