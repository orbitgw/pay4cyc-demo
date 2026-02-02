import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from './pages/HomeView.vue'
import AuthView from './pages/AuthView.vue'
import BikeListView from './pages/BikeListView.vue'
import BuyView from './pages/BuyView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/auth/:type', name: 'Auth', component: AuthView },
  { path: '/bikes', name: 'BikeList', component: BikeListView },
  { path: '/buy/:id', name: 'BikeDetail', component: BuyView }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App).use(router).mount('body')