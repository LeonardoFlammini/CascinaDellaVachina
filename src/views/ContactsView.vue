<template>
  <div class="contacts">
    <PageHeader title="Prenota" image="/images/hero/cancello-aperto.jpeg" />

    <div class="content">
      <a v-if="siteConfig.booking.url" :href="siteConfig.booking.url" target="_blank" rel="noopener" class="booking">
        <span>
          <strong>Prenota su Booking.com</strong>
          <small>Scegli le date e conferma online</small>
        </span>
        <span class="booking-go">Vai a Booking <span aria-hidden="true">→</span></span>
      </a>

      <div class="direct">
        <section class="panel form-panel" aria-labelledby="form-title">
          <h2 id="form-title">Oppure scrivi a noi</h2>
        <form @submit.prevent="handleSubmit" class="contact-form">
          <div class="form-row">
            <div class="form-group">
              <label for="name">Nome e Cognome *</label>
              <input 
                type="text" 
                id="name" 
                v-model="formData.name" 
                required
                placeholder="Il tuo nome"
              >
            </div>

            <div class="form-group">
              <label for="email">Email *</label>
              <input 
                type="email" 
                id="email" 
                v-model="formData.email" 
                required
                placeholder="tua@email.it"
              >
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="phone">Telefono</label>
              <input 
                type="tel" 
                id="phone" 
                v-model="formData.phone"
                placeholder="+39 xxx xxx xxxx"
              >
            </div>

            <div class="form-group">
              <label for="guests">Numero Ospiti</label>
              <select id="guests" v-model="formData.guests">
                <option value="">Seleziona</option>
                <option value="1">1 persona</option>
                <option value="2">2 persone</option>
                <option value="3">3 persone</option>
                <option value="4">4 persone</option>
                <option value="5+">5+ persone</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="checkin">Check-in</label>
              <input 
                type="date" 
                id="checkin" 
                v-model="formData.checkin"
              >
            </div>

            <div class="form-group">
              <label for="checkout">Check-out</label>
              <input 
                type="date" 
                id="checkout" 
                v-model="formData.checkout"
              >
            </div>
          </div>

          <div class="form-group">
            <label for="message">Messaggio *</label>
            <textarea 
              id="message" 
              v-model="formData.message" 
              required
              rows="5"
              placeholder="Scrivici qui la tua richiesta o le tue domande..."
            ></textarea>
          </div>

          <div class="form-group checkbox">
            <input 
              type="checkbox" 
              id="privacy" 
              v-model="formData.privacy" 
              required
            >
            <label for="privacy">
              Accetto la <router-link to="/privacy-policy" target="_blank">Privacy Policy</router-link> e autorizzo il trattamento dei miei dati personali *
            </label>
          </div>

          <button type="submit" class="submit-btn" :disabled="isSubmitting">
            <span v-if="isSubmitting">Invio in corso...</span>
            <span v-else>Invia Richiesta</span>
          </button>

          <p v-if="submitSuccess" class="success-message">
            ✓ Messaggio inviato! Ti risponderemo al più presto.
          </p>

          <p v-if="submitError" class="error-message">
            ✗ Errore nell'invio. Contattaci direttamente a {{ siteConfig.contact.email }}
          </p>
        </form>
        </section>

        <aside class="side">
          <section class="panel channels" aria-labelledby="channels-title">
            <h2 id="channels-title">Parliamone</h2>
            <a :href="getPhoneLink()" class="channel">
              <span class="channel-icon"><svg viewBox="0 0 24 24" class="line" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg></span>
              <span><strong>{{ siteConfig.contact.phone }}</strong><small>{{ siteConfig.contact.phoneHours }}</small></span>
            </a>
            <a :href="getWhatsAppLink('Ciao, vorrei prenotare una camera presso la vostra struttura')" target="_blank" rel="noopener" class="channel">
              <span class="channel-icon whatsapp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg></span>
              <span><strong>WhatsApp</strong><small>Risposta rapida</small></span>
            </a>
            <a :href="getEmailLink()" class="channel">
              <span class="channel-icon"><svg viewBox="0 0 24 24" class="line" aria-hidden="true"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm-1 2 9 6 9-6" /></svg></span>
              <span><strong>{{ siteConfig.contact.email }}</strong><small>Risposta entro 24 ore</small></span>
            </a>
          </section>

          <section class="panel socials" aria-labelledby="social-title">
            <h2 id="social-title">Seguici</h2>
            <a :href="siteConfig.social.facebook.url" target="_blank" rel="noopener" class="social facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              Facebook
            </a>
            <a :href="siteConfig.social.instagram.url" target="_blank" rel="noopener" class="social instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              Instagram
            </a>
            <a :href="siteConfig.social.tripadvisor.url" target="_blank" rel="noopener" class="social tripadvisor">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 00.622 10.973 5.997 5.997 0 008.512-3.307 5.997 5.997 0 008.512 3.307 5.997 5.997 0 00.622-10.973L24 6.648h-4.361c-2.307-1.569-4.976-2.353-7.633-2.353zM7.904 9.42a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zm8.192 0a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zM7.904 11c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268zm8.192 0c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268z" /></svg>
              TripAdvisor
            </a>
          </section>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader.vue'
import { ref, reactive } from 'vue'
import emailjs from '@emailjs/browser'
import { siteConfig, getPhoneLink, getEmailLink, getWhatsAppLink } from '@/config/siteConfig'

// ⚠️ Sostituisci questi valori con quelli del tuo account EmailJS
// Dashboard: https://dashboard.emailjs.com
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const formData = reactive({
  name: '',
  email: '',
  phone: '',
  guests: '',
  checkin: '',
  checkout: '',
  message: '',
  privacy: false
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  submitSuccess.value = false
  submitError.value = false

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Non fornito',
        guests: formData.guests || 'Non specificato',
        checkin: formData.checkin || 'Non specificato',
        checkout: formData.checkout || 'Non specificato',
        message: formData.message,
        privacy_consent: `Consenso accordato il ${new Date().toLocaleString('it-IT')}`,
        to_email: siteConfig.contact.email
      },
      EMAILJS_PUBLIC_KEY
    )

    submitSuccess.value = true
    Object.keys(formData).forEach(key => {
      formData[key] = typeof formData[key] === 'boolean' ? false : ''
    })
    setTimeout(() => { submitSuccess.value = false }, 5000)
  } catch (e) {
    submitError.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.content {
  width: calc(100% - 2rem);
  max-width: 1200px;
  margin: 0.75rem auto 0;
  text-align: left;
}

.booking {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 2rem 2.5rem;
  border-radius: var(--radius-2xl);
  background: #003580;
  color: white;
  transition: transform 0.3s, box-shadow 0.3s;
}

.booking:hover {
  color: white;
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.booking strong {
  display: block;
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  line-height: 1.2;
}

.booking small {
  font-size: var(--font-size-base);
  opacity: 0.85;
}

.booking-go {
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius-md);
  background: white;
  color: #003580;
  font-weight: 700;
}

.direct {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.side {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.panel {
  padding: 1.75rem;
  border-radius: var(--radius-2xl);
  background: var(--color-bg-secondary);
}

.panel h2 {
  margin-bottom: 1.25rem;
  font-size: var(--font-size-2xl);
}

/* sul fondo chiaro i campi sono bianchi */
.form-panel .form-group input,
.form-panel .form-group select,
.form-panel .form-group textarea {
  background: var(--color-bg-primary);
}

.channel {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem;
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
}

.channel + .channel {
  margin-top: 0.5rem;
}

.channel,
.channel:hover {
  background: var(--color-bg-primary);
  color: var(--color-text-primary);
}

.channel:hover {
  box-shadow: var(--shadow-md);
}

.channel > span:last-child {
  min-width: 0;
  overflow-wrap: anywhere;
}

.channel strong {
  display: block;
  font-size: var(--font-size-sm);
}

.channel small {
  color: var(--color-text-tertiary);
}

.channel-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-dark);
  color: white;
}

.channel-icon.whatsapp {
  background: var(--color-whatsapp);
  color: var(--color-bg-dark);
}

.channel-icon svg {
  width: 22px;
  height: 22px;
}

svg.line {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.socials {
  flex: 1;
}

.social {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 48px;
  padding: 0 1rem;
  border-radius: var(--radius-md);
  color: white;
  font-weight: 600;
}

.social + .social {
  margin-top: 0.5rem;
}

.social:hover {
  color: white;
  opacity: 0.9;
}

.social svg {
  width: 20px;
  height: 20px;
}

.facebook { background: #1877f2; }
.instagram { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
.tripadvisor { background: #00af87; }

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  color: var(--color-text-primary);
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid transparent;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-bg-primary);
}

.form-group.checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.form-group.checkbox input {
  width: auto;
  margin: 0;
}

.form-group.checkbox label {
  margin: 0;
  font-weight: normal;
}

.form-group.checkbox a {
  color: var(--color-primary-dark);
}

.submit-btn {
  width: 100%;
  padding: 1rem 2rem;
  background-color: var(--color-primary-dark);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover:not(:disabled) {
  background-color: var(--color-primary-darker);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-note {
  text-align: center;
  margin-top: 1rem;
  color: var(--color-text-secondary);
  background: var(--color-bg-secondary);
  padding: 1rem;
  border-radius: var(--radius-md);
  border-left: 4px solid var(--color-primary);
}

.success-message {
  margin-top: 1rem;
  padding: 1rem;
  background-color: var(--color-success-light);
  color: var(--color-success-text);
  border-radius: var(--radius-md);
  text-align: center;
}

.error-message {
  margin-top: 1rem;
  padding: 1rem;
  background-color: var(--color-error-light);
  color: var(--color-error-text);
  border-radius: var(--radius-md);
  text-align: center;
}

@media (max-width: 900px) {
  .direct {
    grid-template-columns: 1fr;
  }

  /* su schermi stretti i recapiti vengono prima del modulo */
  .side {
    order: -1;
  }

  /* recapiti e social affiancati, per non incolonnare tutto */
  .channels {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  .channels h2,
  .channels .channel:last-child,
  .socials h2 {
    grid-column: 1 / -1;
  }

  .channels h2,
  .socials h2 {
    margin-bottom: 0.5rem;
  }

  .channel + .channel,
  .social + .social {
    margin-top: 0;
  }

  .socials {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }

  .social {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

@media (max-width: 600px) {
  .booking {
    padding: 1.5rem;
  }

  .booking-go {
    width: 100%;
    text-align: center;
  }

  .panel {
    padding: 1.25rem 1rem;
  }

  /* l'email sta su una riga anche a 375px */
  .channel {
    gap: 0.625rem;
    padding: 0.625rem;
  }

  .channel strong {
    font-size: 0.8rem;
  }

}

@media (max-width: 480px) {
  /* sui telefoni stretti l'icona va sopra il testo */
  .channels .channel:not(:last-child) {
    flex-direction: column;
    text-align: center;
  }

  .social {
    flex-direction: column;
    justify-content: center;
    gap: 0.25rem;
    padding: 0.75rem 0.25rem;
    font-size: var(--font-size-sm);
  }
}
</style>
