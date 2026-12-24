<template>
  <div class="reviews">
    <PageHeader title="Cosa dicono i nostri ospiti" image="location/sala-colazioni-vista-frontale" />

    <!-- ogni punteggio è un riquadro interamente cliccabile -->
    <section class="platforms" aria-label="Punteggi sulle piattaforme">
      <a v-for="p in platforms" :key="p.id" :href="p.url" target="_blank" rel="noopener" class="platform" :aria-label="label(p)">
        <span class="name">{{ p.name }}</span>
        <span class="rating">
          <PlatformLogo :id="p.id" />
          <span v-if="p.score" class="score"><strong>{{ p.score }}</strong>/{{ p.scale }}</span>
        </span>
        <template v-if="p.score">
          <span class="bar" aria-hidden="true"><span :style="{ width: percent(p) }"></span></span>
        </template>
        <span v-if="p.count" class="count">{{ p.count }} recensioni</span>
        <span class="more"><span class="more-text">Leggi </span><span aria-hidden="true">→</span></span>
      </a>
    </section>

    <p class="intro">
      Qui trovate i punteggi che gli ospiti ci hanno dato su Google, Tripadvisor e Booking.com, con alcune delle loro parole.
      Le recensioni complete restano sulle piattaforme, dove potete leggerle tutte.
    </p>

    <section v-if="siteConfig.reviews.quotes.length" class="quotes" aria-labelledby="quotes-title">
      <h2 id="quotes-title">Dalle recensioni</h2>
      <p class="note">Una selezione di recensioni positive, riportate come sono state scritte.</p>
      <div class="wall">
        <figure v-for="q in siteConfig.reviews.quotes" :key="q.text" class="quote">
          <blockquote>{{ q.text }}</blockquote>
          <figcaption>
            <span class="initial" aria-hidden="true">{{ q.author.charAt(0) }}</span>
            <span>
              <strong>{{ q.author }}</strong>
              <small>su {{ q.platform }}<template v-if="q.date">, {{ q.date }}</template></small>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import PlatformLogo from '@/components/PlatformLogo.vue'
import { siteConfig } from '@/config/siteConfig'

// Gli indirizzi di Tripadvisor e Booking sono già altrove nella configurazione
const urls = { tripadvisor: siteConfig.social.tripadvisor.url, booking: siteConfig.booking.url }
const platforms = siteConfig.reviews.platforms.map((p) => ({ ...p, url: p.url ?? urls[p.id] }))

const percent = (p) => `${(parseFloat(p.score.replace(',', '.')) / p.scale) * 100}%`
const label = (p) => [`Recensioni su ${p.name}`, p.score && `punteggio ${p.score} su ${p.scale}`, p.count && `${p.count} recensioni`]
  .filter(Boolean).join(', ')
</script>

<style scoped>
.intro,
.platforms,
.quotes {
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  text-align: left;
}

.platforms {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.platform {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-dark);
  color: white;
  transition: transform 0.3s, box-shadow 0.3s;
}

.platform:hover {
  color: white;
}

/* solo col mouse: al tocco il riquadro resterebbe sollevato */
@media (hover: hover) {
  .platform:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-xl);
  }
}

.name {
  font-weight: 600;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.875rem;
}

.score strong {
  font-size: clamp(2rem, 7vw, 4rem);
  line-height: 1;
}

.bar {
  height: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
}

.bar span {
  display: block;
  height: 100%;
  background: var(--color-primary-light);
}

.count {
  font-size: var(--font-size-sm);
  opacity: 0.85;
}

.more {
  margin-top: auto;
  padding-top: 0.5rem;
  color: var(--color-primary-light);
  font-weight: 600;
}

.intro {
  margin-top: 2.5rem;
  max-width: min(62ch, calc(100% - 2rem));
  font-size: var(--font-size-xl);
  line-height: 1.7;
  text-align: center;
}

.quotes {
  margin-top: 2.5rem;
  margin-bottom: 3rem;
}

h2 {
  margin-bottom: 0.25rem;
  font-size: var(--font-size-3xl);
}

.note {
  margin: 0 0 1rem;
}

/* riquadri di altezza diversa incastrati a colonne */
.wall {
  columns: 3;
  column-gap: 0.75rem;
}

.quote {
  break-inside: avoid;
  margin: 0 0 0.75rem;
  padding: 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

blockquote {
  margin: 0 0 1.25rem;
  color: var(--color-text-primary);
  font-size: var(--font-size-lg);
  line-height: 1.6;
}

blockquote::before {
  content: '“';
  display: block;
  height: 2rem;
  color: var(--color-primary-dark);
  font-size: 4rem;
  line-height: 1;
}

figcaption {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  line-height: 1.4;
}

.initial {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-primary);
  color: var(--color-primary-dark);
  font-weight: 700;
}

figcaption strong,
figcaption small {
  display: block;
}

figcaption small {
  color: var(--color-text-tertiary);
}

@media (max-width: 900px) {
  .wall {
    columns: 2;
  }
}

@media (max-width: 600px) {
  /* un'unica card scura con una riga per piattaforma */
  .platforms {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0.5rem 1.25rem;
    border-radius: var(--radius-2xl);
    background: var(--color-bg-dark);
  }

  .platform {
    display: grid;
    grid-template-columns: auto 1fr auto auto;
    grid-template-areas:
      'logo name score arrow'
      'logo count score arrow';
    align-items: center;
    column-gap: 0.875rem;
    row-gap: 0;
    padding: 0.875rem 0;
    border-radius: 0;
    background: none;
  }

  .platform + .platform {
    border-top: 1px solid rgba(255, 255, 255, 0.15);
  }

  .rating {
    display: contents;
  }

  .logo {
    grid-area: logo;
  }

  .name {
    grid-area: name;
  }

  .count {
    grid-area: count;
  }

  .score {
    grid-area: score;
  }

  .score strong {
    font-size: 2rem;
  }

  .more {
    grid-area: arrow;
    margin: 0;
    padding: 0;
  }

  .bar,
  .more-text {
    display: none;
  }

  .wall {
    columns: 1;
  }

  .quote {
    padding: 1.25rem;
  }

  .intro,
  blockquote {
    font-size: var(--font-size-base);
  }
}
</style>
