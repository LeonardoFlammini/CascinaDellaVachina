<template>
  <div class="contacts">
    <div class="page-header">
      <h1>Contattaci</h1>
      <p>Siamo a tua disposizione per ogni informazione</p>
    </div>

    <div class="container">
      <template v-if="siteConfig.booking.url">
        <a :href="siteConfig.booking.url" target="_blank" rel="noopener" class="social-btn booking booking-cta">
          <span>🏨 Prenota su Booking.com</span>
        </a>
        <div class="divider"><span>oppure</span></div>
      </template>

      <div class="contacts-grid">
        <!-- Contact Information -->
        <section class="contact-info">
          <h2>Informazioni di Contatto</h2>
          
          <div class="info-cards">
            <div class="info-card">
              <div class="icon"><a :href="getPhoneLink()">📞</a></div>
              <h3>Telefono</h3>
              <p><a :href="getPhoneLink()">{{ siteConfig.contact.phone }}</a></p>
              <p class="note">{{ siteConfig.contact.phoneHours }}</p>
            </div>

            <div class="info-card">
              <div class="icon"><a :href="getEmailLink()">📧</a></div>
              <h3>Email</h3>
              <p><a :href="getEmailLink()">{{ siteConfig.contact.email }}</a></p>
              <p class="note">Risposta entro 24 ore</p>
            </div>

            <div class="info-card">
              <div class="icon">
                <a :href="getWhatsAppLink('Ciao, vorrei prenotare una camera presso la vostra struttura')" target="_blank"><svg width="40" height="40" viewBox="0 0 24 24" fill="#25D366" style="display: inline-block;">
                 <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg></a> 
              </div>
              <h3>WhatsApp</h3>
              <p><a :href="getWhatsAppLink('Ciao, vorrei prenotare una camera presso la vostra struttura')" target="_blank">Chatta con noi</a></p>
              <p class="note">Risposta rapida</p>
            </div>
          </div>

          <div class="social-section">
            <h3>Seguici sui Social</h3>
            <div class="social-links">
              <a :href="siteConfig.social.facebook.url" target="_blank" class="social-btn facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
              <a :href="siteConfig.social.instagram.url" target="_blank" class="social-btn instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                <span>Instagram</span>
              </a>
              <a :href="siteConfig.social.tripadvisor.url" target="_blank" class="social-btn tripadvisor">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                  <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 00.622 10.973 5.997 5.997 0 008.512-3.307 5.997 5.997 0 008.512 3.307 5.997 5.997 0 00.622-10.973L24 6.648h-4.361c-2.307-1.569-4.976-2.353-7.633-2.353zM7.904 9.42a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zm8.192 0a3.428 3.428 0 110 6.857 3.428 3.428 0 010-6.857zM7.904 11c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268zm8.192 0c-.902 0-1.634.731-1.634 1.634s.732 1.634 1.634 1.634a1.634 1.634 0 000-3.268z"/>
                </svg>
                <span>TripAdvisor</span>
              </a>
            </div>
          </div>
        </section>

        <!-- Contact Form -->
        <section class="contact-form-section">
          <h2>Richiedi Informazioni</h2>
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
      </div>
    </div>
  </div>
</template>

<script setup>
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
.page-header {
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80') center/cover;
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
  max-width: 1400px;
  margin: 0 auto;
  padding: 4rem 20px;
}

.contacts-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
}

h2 {
  color: var(--color-text-primary);
  font-size: 2rem;
  margin-bottom: 2rem;
}

.info-cards {
  display: grid;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.info-card {
  background: white;
  padding: 1.5rem;
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.info-card .icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.info-card h3 {
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.info-card p {
  margin: 0.3rem 0;
}

.info-card a {
  color: var(--color-primary-dark);
  text-decoration: none;
  font-weight: 600;
}

.info-card a:hover {
  text-decoration: underline;
}

.info-card .icon a:hover {
  text-decoration: none;
}

.info-card .note {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

.social-section {
  background: var(--color-bg-secondary);
  padding: 2rem;
  border-radius: var(--radius-lg);
  text-align: center;
}

.social-section h3 {
  color: var(--color-text-primary);
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  padding: 1rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  color: white;
  font-weight: 600;
  transition: opacity 0.3s, transform 0.3s;
}

.social-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.social-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.facebook { background-color: #1877f2; }
.instagram { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
.tripadvisor { background-color: #00af87; }
.booking { background-color: #003580; }

.booking-cta {
  width: 100%;
  padding: 1.4rem;
  font-size: 1.3rem;
}

.divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 2rem 0 3rem;
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.9rem;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.contact-form {
  background: white;
  padding: 2rem;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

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

@media (max-width: 968px) {
  .contacts-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .page-header p {
    font-size: 1.1rem;
  }
  
  .contact-form {
    padding: 1.5rem;
  }
}
</style>
