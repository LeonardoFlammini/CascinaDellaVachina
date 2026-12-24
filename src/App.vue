<script setup>
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'
import CookieBanner from './components/CookieBanner.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'
import ColorSwitcher from './components/devcomponents/ColorSwitcher.vue'

const isDev = import.meta.env.DEV
</script>

<template>
  <div id="app">
    <!-- <template v-if="isDev"> -->
    <template v-if="0">
      <ColorSwitcher />
      <div class="dev-offset"></div>
    </template>
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
    <WhatsAppButton />
    <CookieBanner />
  </div>
</template>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.dev-offset {
  height: 33px; /* compensa l'altezza della barra ColorSwitcher */
}
</style>
