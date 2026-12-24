<template>
  <Transition name="slide-up">
    <section v-if="!cookieConsent" class="cookie-banner" aria-labelledby="cookie-title">
      <h2 id="cookie-title">Cookie</h2>
      <p>
        Usiamo solo <strong>cookie tecnici</strong>.
        Quelli di Google Maps te li chiediamo a parte, se apri la mappa.
      </p>
      <div class="cookie-actions">
        <button type="button" @click="acceptCookies" class="btn-accept">Ho capito</button>
        <router-link to="/privacy-policy" class="privacy-link">Privacy Policy</router-link>
      </div>
    </section>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const cookieConsent = ref(true) // Inizia come true per non mostrare subito

// Controlla se l'utente ha già accettato
onMounted(() => {
  const consent = localStorage.getItem('cookieConsent')
  if (!consent) {
    // Mostra il banner dopo un piccolo delay per evitare flash
    setTimeout(() => {
      cookieConsent.value = false
    }, 500)
  }
})

const acceptCookies = () => {
  localStorage.setItem('cookieConsent', 'true')
  localStorage.setItem('cookieConsentDate', new Date().toISOString())
  cookieConsent.value = true
}
</script>

<style scoped>
/* card flottante in basso a sinistra: lascia libero il pulsante WhatsApp */
.cookie-banner {
  position: fixed;
  left: 1rem;
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 9999;
  width: min(360px, calc(100% - 2rem));
  padding: 1.5rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-dark);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
  color: white;
  text-align: left;
}

h2 {
  margin: 0 0 0.25rem;
  font-size: var(--font-size-xl);
  color: white;
}

p {
  margin: 0 0 1.25rem;
  font-size: var(--font-size-sm);
  line-height: 1.6;
}

.cookie-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.btn-accept {
  min-height: 44px;
  padding: 0 1.75rem;
  border: none;
  border-radius: var(--radius-md);
  background: var(--color-primary-dark);
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.btn-accept:hover {
  background: var(--color-primary-darker);
}

.privacy-link {
  color: white;
  font-size: var(--font-size-sm);
  text-decoration: underline;
}

.privacy-link:hover {
  color: white;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(calc(100% + 1rem));
  opacity: 0;
}
</style>
