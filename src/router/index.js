import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomsView from '../views/RoomsView.vue'
import RoomView from '../views/RoomView.vue'
import { rooms } from '../config/rooms'
import ServicesView from '../views/ServicesView.vue'
import LocationView from '../views/LocationView.vue'
import GalleryView from '../views/GalleryView.vue'
import ContactsView from '../views/ContactsView.vue'
import PrivacyPolicyView from '../views/PrivacyPolicyView.vue'
import ReviewsView from '../views/ReviewsView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Home - Cascina della Vachina' }
  },
  {
    path: '/camere',
    name: 'rooms',
    component: RoomsView,
    meta: { title: 'Le Camere - Cascina della Vachina' }
  },
  ...rooms.map((room) => ({
    path: `/camere/${room.slug}`,
    name: `room-${room.slug}`,
    component: RoomView,
    props: { slug: room.slug },
    meta: { title: `${room.name} - Cascina della Vachina` }
  })),
  {
    path: '/servizi',
    name: 'services',
    component: ServicesView,
    meta: { title: 'Servizi - Cascina della Vachina' }
  },
  {
    path: '/dove-siamo',
    name: 'location',
    component: LocationView,
    meta: { title: 'Dove Siamo - Cascina della Vachina' }
  },
  {
    path: '/galleria',
    name: 'gallery',
    component: GalleryView,
    meta: { title: 'Galleria - Cascina della Vachina' }
  },
  {
    path: '/contatti',
    name: 'contacts',
    component: ContactsView,
    meta: { title: 'Prenota - Cascina della Vachina' }
  },
  {
    path: '/recensioni',
    name: 'reviews',
    component: ReviewsView,
    meta: { title: 'Recensioni degli ospiti - Cascina della Vachina' }
  },
  {
    path: '/privacy-policy',
    name: 'privacy',
    component: PrivacyPolicyView,
    meta: { title: 'Privacy Policy - Cascina della Vachina' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: 'Pagina non trovata - Cascina della Vachina' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { el: to.hash, top: 150 } // 150: barra palette + header fisso
    } else {
      return { top: 0 }
    }
  }
})

// Update page title on route change
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Cascina della Vachina'
  next()
})

export default router
