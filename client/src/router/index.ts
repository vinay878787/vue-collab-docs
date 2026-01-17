import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import Document from '@/pages/Document.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/doc/:id', component: Document }
  ]
})
