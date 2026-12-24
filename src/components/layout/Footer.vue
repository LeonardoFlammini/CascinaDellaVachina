<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <nav class="footer-section" aria-labelledby="footer-map">
          <h4 id="footer-map">Esplora</h4>
          <ul class="sitemap">
            <li v-for="page in pages" :key="page.to">
              <router-link :to="page.to">{{ page.label }}</router-link>
            </li>
          </ul>
        </nav>

        <div class="footer-section">
          <h4>Contatti</h4>
          <div class="contacts">
            <a :href="getPhoneLink()" class="contact">
              <span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg></span>
              <span><strong>{{ siteConfig.contact.phone }}</strong><small>{{ siteConfig.contact.phoneHours }}</small></span>
            </a>
            <a :href="getEmailLink()" class="contact">
              <span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm-1 2 9 6 9-6" /></svg></span>
              <span><strong>{{ siteConfig.contact.email }}</strong><small>Scrivici una mail</small></span>
            </a>
            <router-link to="/dove-siamo" class="contact">
              <span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg></span>
              <span><strong>{{ getFullAddress() }}</strong><small>Come arrivare</small></span>
            </router-link>
          </div>
          <a :href="getWhatsAppLink('Ciao, vorrei prenotare una camera presso la vostra struttura')" target="_blank" rel="noopener" class="whatsapp">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            Scrivici su WhatsApp
          </a>
        </div>

        <div class="footer-section">
          <h4>Seguici</h4>
          <div class="social-links">
            <a :href="siteConfig.social.facebook.url" target="_blank" rel="noopener" class="social-icon" aria-label="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a :href="siteConfig.social.instagram.url" target="_blank" rel="noopener" class="social-icon" aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a :href="siteConfig.social.tripadvisor.url" target="_blank" rel="noopener" class="social-icon" aria-label="TripAdvisor">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 00.622 10.973 5.997 5.997 0 008.512-3.307 5.997 5.997 0 008.512 3.307 5.997 5.997 0 00.622-10.973L24 6.648h-4.361c-2.307-1.569-4.976-2.353-7.633-2.353zM7.904 9.42a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zm8.192 0a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zM7.904 11c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268zm8.192 0c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <nav class="footer-links" aria-label="Informazioni legali">
          <router-link to="/privacy-policy">Privacy Policy</router-link>
          <router-link to="/privacy-policy#cookie">Cookie Policy</router-link>
        </nav>
        <p class="footer-legal">
          &copy; {{ currentYear }} {{ siteConfig.company.legalName }} · {{ getCompanyAddress() }}<br>
          P. IVA {{ siteConfig.company.vatNumber }} · C.F. {{ siteConfig.company.taxCode }}
        </p>
         <p>Made with ❤️ by Leonardo Flammini dev</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { siteConfig, getPhoneLink, getEmailLink, getFullAddress, getCompanyAddress, getWhatsAppLink } from '@/config/siteConfig'

const pages = [
  { to: '/', label: 'Home' },
  { to: '/camere', label: 'Le Camere' },
  { to: '/servizi', label: 'Servizi' },
  { to: '/dove-siamo', label: 'Dove Siamo' },
  { to: '/galleria', label: 'Galleria' },
  { to: '/recensioni', label: 'Recensioni' },
  { to: '/contatti', label: 'Prenota' }
]

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background-color: var(--color-bg-dark);
  color: #fff;
  padding: 3rem 0 1rem;
  margin: 4rem 1rem 1rem;
  border-radius: var(--radius-2xl);
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 1.6fr auto;
  gap: 3rem;
  margin-bottom: 2rem;
  text-align: left;
}

.footer-section h4 {
  margin: 0 0 1.25rem;
  color: var(--color-primary-light);
  font-size: var(--font-size-sm);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.footer-section a {
  color: #fff;
  text-decoration: none;
}

.sitemap {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem 1rem;
}

.sitemap a {
  display: inline-block;
  padding: 0.4rem 0;
  transition: color 0.2s;
}

.sitemap a:hover {
  color: var(--color-primary-light);
}

.contacts {
  display: grid;
  gap: 0.25rem;
  margin: 0 -0.5rem 1rem;
}

.contact {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  transition: background-color 0.2s;
}

.contact:hover {
  background: rgba(255, 255, 255, 0.07);
}

.contact > span:last-child {
  min-width: 0;
  overflow-wrap: anywhere;
}

.contact strong {
  display: block;
  font-weight: 500;
}

.contact small {
  display: block;
  color: rgba(255, 255, 255, 0.65);
}

.contact-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-accent);
}

.contact-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-section .whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0 1.5rem;
  border-radius: var(--radius-md);
  background: var(--color-whatsapp);
  color: var(--color-bg-dark);
  font-weight: 600;
}

.whatsapp svg {
  width: 20px;
  height: 20px;
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  color: #fff;
  transition: background-color 0.3s, transform 0.3s;
}

.social-icon:hover {
  background-color: var(--color-primary-dark);
  color: #fff;
  transform: translateY(-3px);
}

.social-icon svg {
  width: 20px;
  height: 20px;
}

.footer-links {
  margin: 0.5rem 0;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--color-primary-light);
  text-decoration: underline;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--color-primary-light);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-bottom p {
  margin: 0;
  opacity: 0.8;
}

.footer-bottom .footer-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.footer-legal {
  font-size: 0.85rem;
  margin-bottom: 0.75rem !important;
}

/* spazio per il pulsante WhatsApp fisso, che coprirebbe l'ultima riga */
@media (max-width: 768px) {
  .footer-bottom {
    padding-bottom: 3.5rem;
  }
}
</style>
