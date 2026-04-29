import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useBookStore } from '../stores/bookStore'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
        },
        {
          path: "/books",
          redirect: "/",
        },
        {
            path: '/book/:id',
            name: 'book',
            component: () => import('../views/BookView.vue'),
            props: true,  // id se prosljeđuje kao prop
        },
        {
            // catch-all ruta – mora biti ZADNJA
            path: '/:pathMatch(.*)*',
            name: 'NotFound',
            component: () => import('../views/NotFoundView.vue'),
        },
    ],
})

// Navigation guard – štiti /book/:id od nepostojećih knjiga
router.beforeEach((to) => {
    if (to.name === 'book') {
        const store = useBookStore()
        const id = Number(to.params.id)
        const exists = store.books.some(b => b.id === id)
        if (!exists) {
            return { name: 'home' }  // preusmjeri na home ako knjiga ne postoji
        }
    }
    // ako ništa ne returnamo – navigacija se nastavlja normalno
})

export default router
