<template>
  <div class="services">
    <div class="page-header">
      <h1>I Nostri Servizi</h1>
      <p>Tutto quello che offriamo per il tuo comfort</p>
    </div>

    <div class="container">
      <div class="services-grid">
        <div class="service-card" v-for="service in services" :key="service.id">
          <div class="service-icon">{{ service.icon }}</div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <ul v-if="service.details">
            <li v-for="detail in service.details" :key="detail">{{ detail }}</li>
          </ul>
        </div>
      </div>

      <section class="info-section">
        <h2>Informazioni Utili</h2>
        <div class="info-grid">
          <div class="info-card">
            <h4>Check-in / Check-out</h4>
            <p><strong>Check-in:</strong> dalle {{ siteConfig.checkIn.from }} alle {{ siteConfig.checkIn.to }}</p>
            <p><strong>Check-out:</strong> entro le {{ siteConfig.checkOut.time }}</p>
            <p class="note">{{ siteConfig.checkIn.note }}</p>
          </div>
          <div class="info-card">
            <h4>Cancellazione</h4>
            <p>{{ siteConfig.policies.cancellation }}</p>
            <p class="note">{{ siteConfig.policies.cancellationNote }}</p>
          </div>
          <div class="info-card">
            <h4>Animali</h4>
            <p>{{ siteConfig.policies.pets.description }}</p>
            <!-- <p class="note">Supplemento di {{ siteConfig.policies.pets.fee }}</p> -->
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import siteConfig from '@/config/siteConfig'

const services = siteConfig.services
</script>

<style scoped>
.page-header {
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url('/images/location/sala-colazioni-vista-laterale.jpeg') center/cover;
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 20px;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.service-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.service-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.service-card p {
  color: var(--color-text-tertiary);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.service-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.service-card li {
  color: var(--color-text-secondary);
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
}

.service-card li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--color-primary-dark);
  font-weight: bold;
}

.info-section {
  background-color: var(--color-bg-secondary);
  padding: 3rem;
  border-radius: var(--radius-lg);
  margin-top: 3rem;
}

.info-section h2 {
  text-align: center;
  color: var(--color-text-primary);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.info-card {
  background: white;
  padding: 1.5rem;
  border-radius: var(--radius-md);
}

.info-card h4 {
  color: var(--color-primary-dark);
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.info-card p {
  color: var(--color-text-secondary);
  margin: 0.5rem 0;
  line-height: 1.6;
}

.info-card .note {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  font-style: italic;
  margin-top: 0.8rem;
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .page-header p {
    font-size: 1.1rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
  
  .info-section {
    padding: 2rem 1rem;
  }
}
</style>
