<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="home-hero">
      <div class="tile main">
        <img :src="img('hero/cancello-aperto')" alt="Il cancello aperto della Cascina della Vachina" fetchpriority="high">
        <div class="hero-content">
          <h1>Benvenuti alla Cascina della Vachina</h1>
          <div class="hero-actions">
            <router-link to="/contatti" class="cta-button">Prenota Ora</router-link>
            <router-link to="/camere" class="cta-button light">Scopri le camere</router-link>
          </div>
        </div>
      </div>
      <router-link to="/galleria" class="tile link">
        <img :src="img('gallery/lago-lungo-pontile')" alt="">
        <span>Galleria <span aria-hidden="true">→</span></span>
      </router-link>
      <router-link to="/dove-siamo" class="tile link">
        <img :src="img('gallery/poggio-bustone-vicolo')" alt="">
        <span>Dove siamo <span aria-hidden="true">→</span></span>
      </router-link>
    </section>

    <p class="intro">
      Un bed &amp; breakfast immerso nella natura, dove <em>tradizione e comfort</em> si incontrano.
      <span>E un punto di partenza comodo per scoprire il territorio.</span>
    </p>

    <!-- voti delle piattaforme: tutta la striscia porta alle recensioni -->
    <router-link to="/recensioni" class="reviews-strip">
      <span v-for="p in scores" :key="p.id" class="vote">
        <PlatformLogo :id="p.id" />
        <span><strong>{{ p.score }}</strong>/{{ p.scale }}<small>{{ p.name }}</small></span>
      </span>
      <span class="read">Leggi le recensioni <span aria-hidden="true">→</span></span>
    </router-link>

    <section class="mosaic" aria-labelledby="mosaic-title">
      <h2 id="mosaic-title" class="sr-only">La vita in cascina</h2>

      <article class="card photo breakfast">
        <img :src="img('location/sala-colazioni-vista-frontale')" alt="La sala colazioni" loading="lazy">
        <div>
          <h3>La mattina comincia a tavola</h3>
          <p>Prodotti freschi e locali, per partire con gusto.</p>
        </div>
      </article>

      <article class="card dark">
        <h3>Qui il caos resta fuori</h3>
        <p>Un ambiente tranquillo e riservato, per concedersi momenti di pace.</p>
      </article>

      <article class="card photo">
        <img :src="img('gallery/prati-san-giacomo')" alt="I prati di San Giacomo" loading="lazy">
        <div>
          <h3>Natura a pochi passi</h3>
        </div>
      </article>

      <article class="card soft">
        <h3>Come a casa</h3>
        <p>Un'accoglienza calorosa, in un ambiente familiare e genuino.</p>
      </article>

      <article class="card accent">
        <h3>Comodi, tutti</h3>
        <p>Camere accessibili, pensate anche per le persone con disabilità.</p>
      </article>

      <router-link to="/dove-siamo" class="card soft link">
        <h3>Vicini a ciò che conta</h3>
        <p>Facile da raggiungere, a breve distanza dalle principali attrazioni.</p>
        <span class="more">Come arrivare <span aria-hidden="true">→</span></span>
      </router-link>
    </section>

    <section class="invite">
      <h2>Ci vediamo in cascina?</h2>
      <div class="hero-actions">
        <router-link to="/contatti" class="cta-button">Prenota il soggiorno</router-link>
        <a :href="getWhatsAppLink('Ciao, vorrei prenotare una camera presso la vostra struttura')" target="_blank" rel="noopener" class="cta-button light">Scrivici su WhatsApp</a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { img } from '@/utils/images'
import { siteConfig, getWhatsAppLink } from '@/config/siteConfig'
import PlatformLogo from '@/components/PlatformLogo.vue'

const scores = siteConfig.reviews.platforms.filter((p) => p.score)
</script>

<style scoped>
/* Hero a riquadri: foto principale più due scorciatoie */
.home-hero {
  display: grid;
  grid-template-columns: 2.2fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 0.75rem;
  height: clamp(460px, 72vh, 640px);
  margin: 0.75rem 1rem 0;
}

.tile {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-dark);
}

.tile.main {
  grid-row: span 2;
}

.tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tile::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 40%, rgba(0, 0, 0, 0.75));
  pointer-events: none;
}

.hero-content {
  position: absolute;
  z-index: 1;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2.5rem;
  text-align: left;
}

.hero-content h1 {
  max-width: 16ch;
  margin-bottom: 1.5rem;
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  color: white;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tile.link {
  display: block;
  transition: transform 0.3s, box-shadow 0.3s;
}

.tile.link:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.tile.link > span {
  position: absolute;
  z-index: 1;
  left: 1.5rem;
  bottom: 1.25rem;
  color: white;
  font-size: var(--font-size-xl);
  font-weight: 600;
}

.cta-button {
  display: inline-block;
  padding: 1rem 2rem;
  background-color: var(--color-primary-dark);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: background-color 0.3s;
}

.cta-button:hover {
  background-color: var(--color-primary-darker);
}

.cta-button.light {
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--color-bg-dark);
}

.cta-button.light:hover {
  background-color: white;
}

.reviews-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  /* stessa larghezza del mosaico che segue */
  width: calc(100% - 2rem);
  max-width: 1168px;
  margin: 0 auto 4rem;
  padding: 1rem 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  text-align: left;
}

.reviews-strip:hover {
  color: var(--color-text-primary);
}

.vote {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  line-height: 1.3;
}

.vote strong {
  font-size: var(--font-size-2xl);
}

.vote small {
  display: block;
  color: var(--color-text-tertiary);
}

.read {
  color: var(--color-primary-dark);
  font-weight: 600;
}

@media (hover: hover) {
  .reviews-strip {
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .reviews-strip:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
}

@media (max-width: 600px) {
  /* tre colonne uguali: simbolo, voto e nome uno sotto l'altro */
  .reviews-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem 0;
    padding: 1.25rem 0.75rem 0.75rem;
  }

  .vote {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .vote + .vote {
    border-left: 1px solid var(--color-border);
  }

  .vote small {
    font-size: var(--font-size-sm);
  }

  .read {
    grid-column: 1 / -1;
    padding: 0.75rem;
    border-radius: var(--radius-md);
    background: var(--color-bg-primary);
    font-size: var(--font-size-sm);
    text-align: center;
  }
}

.intro {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 20px 2rem;
  font-size: clamp(1.5rem, 3.2vw, 2.25rem);
  line-height: 1.45;
  text-align: center;
  text-wrap: balance;
  color: var(--color-text-primary);
}

.intro em {
  font-style: normal;
  color: var(--color-primary-dark);
}

.intro span {
  color: var(--color-text-tertiary);
}

.mosaic {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(230px, auto);
  gap: 0.75rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.card {
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2rem;
  text-align: left;
  border-radius: var(--radius-2xl);
}

.card h3 {
  margin-bottom: 0.5rem;
  color: inherit;
}

.card p {
  margin: 0;
}

.card.breakfast {
  grid-column: span 7;
  grid-row: span 2;
}

.card.dark,
.card.breakfast ~ .card.photo {
  grid-column: span 5;
}

.card.photo {
  position: relative;
  overflow: hidden;
  color: white;
  background: var(--color-bg-dark);
}

.card.photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card.photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 35%, rgba(0, 0, 0, 0.75));
}

.card.photo div {
  position: relative;
  z-index: 1;
}

.card.dark {
  background: var(--color-bg-dark);
  color: white;
}

.card.soft {
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
}

.card.accent {
  background: var(--color-accent);
  color: var(--color-bg-dark);
}

.card.link {
  transition: transform 0.3s, box-shadow 0.3s;
}

.card.link:hover {
  color: var(--color-text-primary);
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.more {
  margin-top: 1rem;
  font-weight: 600;
  color: var(--color-primary-dark);
}

.invite {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  max-width: 1168px;
  margin: 0.75rem auto 0;
  width: calc(100% - 2rem);
  padding: 2.5rem 2rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-tertiary);
}

.invite h2 {
  margin: 0;
}

@media (max-width: 768px) {
  .home-hero {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 420px 150px;
    height: auto;
  }

  .tile.main {
    grid-column: span 2;
    grid-row: auto;
  }

  .hero-content {
    padding: 1.25rem;
  }

  .tile.link > span {
    left: 1rem;
    bottom: 0.75rem;
    font-size: var(--font-size-base);
  }

  .intro {
    padding: 3rem 20px 1.75rem;
  }

  .reviews-strip {
    margin-bottom: 3rem;
  }

  .card,
  .card.breakfast,
  .card.dark,
  .card.breakfast ~ .card.photo {
    grid-column: 1 / -1;
    grid-row: auto;
    padding: 1.5rem;
  }

  .mosaic {
    grid-auto-rows: minmax(170px, auto);
  }

  .card.photo {
    min-height: 260px;
  }

  .invite {
    justify-content: center;
    text-align: center;
  }

  .invite .hero-actions {
    justify-content: center;
  }
}

/* Telefono: riquadri affiancati a coppie, meno incolonnati */
@media (max-width: 600px) {
  .home-hero {
    grid-template-rows: 400px 130px;
    gap: 0.5rem;
  }

  .hero-actions {
    flex-wrap: nowrap;
    gap: 0.5rem;
  }

  .cta-button {
    flex: 1;
    padding: 0.875rem 0.5rem;
    text-align: center;
    font-size: var(--font-size-sm);
  }

  .reviews-strip {
    margin-bottom: 2rem;
  }

  .intro {
    padding: 2rem 20px 1.25rem;
    font-size: 1.25rem;
  }

  .mosaic {
    grid-template-columns: 1fr 1fr;
    grid-auto-rows: minmax(150px, auto);
    gap: 0.5rem;
    padding: 0 1rem;
  }

  .card,
  .card.dark,
  .card.breakfast ~ .card.photo {
    grid-column: span 1;
    padding: 1.1rem;
    border-radius: var(--radius-xl);
  }

  .card.breakfast,
  .card.link {
    grid-column: 1 / -1;
  }

  .card h3 {
    font-size: var(--font-size-lg);
  }

  .card p {
    font-size: var(--font-size-sm);
    line-height: 1.5;
  }

  .card.photo {
    min-height: 170px;
  }

  .card.breakfast {
    min-height: 230px;
  }

  .card.link {
    min-height: 0;
  }

  .invite {
    margin-top: 0.5rem;
    padding: 1.5rem 1rem;
  }

  .invite .hero-actions {
    width: 100%;
  }
}
</style>
