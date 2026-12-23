<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="home-hero">
      <div class="tile main">
        <img src="/images/hero/cancello-aperto.jpeg" alt="Il cancello aperto della Cascina della Vachina" fetchpriority="high">
        <div class="hero-content">
          <h1>Benvenuti alla Cascina della Vachina</h1>
          <div class="hero-actions">
            <router-link to="/contatti" class="cta-button">Prenota Ora</router-link>
            <router-link to="/camere" class="cta-button light">Scopri le camere</router-link>
          </div>
        </div>
      </div>
      <router-link to="/galleria" class="tile link">
        <img src="/images/gallery/lago-lungo-pontile.jpeg" alt="">
        <span>Galleria <span aria-hidden="true">→</span></span>
      </router-link>
      <router-link to="/dove-siamo" class="tile link">
        <img src="/images/gallery/poggio-bustone-vicolo.jpeg" alt="">
        <span>Dove siamo <span aria-hidden="true">→</span></span>
      </router-link>
    </section>

    <!-- About Section -->
    <section class="section about">
      <div class="container">
        <h2>La Nostra Storia</h2>
        <p>
          La Cascina della Vachina è un bed & breakfast immerso nella natura,
          dove tradizione e comfort si incontrano per offrirvi un'esperienza unica.
          Situato in una posizione strategica, è il punto di partenza ideale per
          esplorare le bellezze del territorio.
        </p>
      </div>
    </section>

    <!-- Highlights Section -->
    <section class="section highlights">
      <div class="container">
        <h2>Perché Sceglierci</h2>
        <div class="highlights-grid">
          <div class="highlight-card">
            <div class="highlight-icon">🏡</div>
            <h3>Ambiente Familiare</h3>
            <p>Un'accoglienza calorosa in un ambiente genuino e rilassante</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">🥐</div>
            <h3>Colazione Genuina</h3>
            <p>Prodotti freschi e locali per iniziare la giornata con gusto</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">📍</div>
            <h3>Posizione Ideale</h3>
            <p>Facilmente raggiungibile e vicino alle principali attrazioni</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">🌳</div>
            <h3>Immersi nella Natura</h3>
            <p>Tranquillità e paesaggi mozzafiato a pochi passi</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">🤫</div>
            <h3>Ambiente Tranquillo e Riservato</h3>
            <p>Perfetto per concedersi momenti di pace lontano dal caos</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">♿</div>
            <h3>Camere Accessibili</h3>
            <p>Spazi pensati per garantire comfort e facilità di accesso alle persone con disabilità</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section cta-section">
      <div class="container">
        <h2>Pronto per la Tua Vacanza?</h2>
        <p>Contattaci per prenotare il tuo soggiorno</p>
        <router-link to="/contatti" class="cta-button">Contattaci</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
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

.section {
  padding: 4rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: var(--color-text-primary);
}

.about {
  background-color: var(--color-bg-secondary);
  margin: 2rem 1rem 0;
  border-radius: var(--radius-2xl);
}

.about p {
  font-size: 1.2rem;
  line-height: 1.8;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  color: var(--color-text-secondary);
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.highlight-card {
  background: white;
  padding: 2rem;
  border-radius: var(--radius-lg);
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.highlight-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.highlight-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 1rem;
}

.highlight-card p {
  color: var(--color-text-tertiary);
  line-height: 1.6;
}

.cta-section {
  margin: 0 1rem;
  border-radius: var(--radius-2xl);
  background-color: var(--color-bg-dark);
  color: white;
  text-align: center;
}

.cta-section h2 {
  color: white;
}

.cta-section p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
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

  .section h2 {
    font-size: 2rem;
  }
}
</style>
