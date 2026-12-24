<template>
  <!-- simboli delle piattaforme di recensioni, per riconoscerle accanto al punteggio -->
  <span class="logo" aria-hidden="true">
    <svg v-if="id === 'google'" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
    <svg v-else-if="id === 'tripadvisor'" viewBox="0 0 24 24" fill="#00AF87">
      <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 00.622 10.973 5.997 5.997 0 008.512-3.307 5.997 5.997 0 008.512 3.307 5.997 5.997 0 00.622-10.973L24 6.648h-4.361c-2.307-1.569-4.976-2.353-7.633-2.353zM7.904 9.42a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zm8.192 0a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zM7.904 11c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268zm8.192 0c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268z" />
    </svg>
    <span v-else-if="id === 'booking'" class="booking">B.</span>
  </span>
</template>

<script setup>
defineProps({ id: { type: String, required: true } })
</script>

<style scoped>
.logo {
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: white;
}

svg {
  width: 30px;
  height: 30px;
}

.booking {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: #003580;
  color: white;
  font-size: 1.6rem;
  font-weight: 800;
}

@media (max-width: 600px) {
  .logo {
    width: 40px;
    height: 40px;
  }

  svg {
    width: 26px;
    height: 26px;
  }
}
</style>
