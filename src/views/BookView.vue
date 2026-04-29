<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'

// id dolazi kao prop jer smo u routeru postavili props: true
const props = defineProps(['id'])

const store = useBookStore()
const router = useRouter()

// Tražimo knjigu po id-u (id iz URL-a je string, pa ga pretvaramo u broj)
const book = computed(() => store.books.find(b => b.id === Number(props.id)))
</script>

<template>
    <main v-if="book">
        <h1>{{ book.title }}</h1>
        <p>Autor: {{ book.author }}</p>
        <p>Status: {{ book.read ? '✅ Pročitana' : '📖 Čitam' }}</p>

        <button @click="store.toggleRead(book.id)">
            {{ book.read ? 'Označi kao nepročitanu' : 'Označi kao pročitanu' }}
        </button>

        <br><br>

        <!-- router.back() vraća na prethodnu stranicu iz povijesti -->
        <button @click="router.back()">← Natrag</button>
    </main>

    <!-- Navigation guard bi trebao spriječiti da dođemo ovdje bez knjige,
         ali dobra praksa je imati fallback i u komponenti -->
    <main v-else>
        <p>Knjiga nije pronađena.</p>
        <button @click="router.push('/')">Na početnu</button>
    </main>
</template>