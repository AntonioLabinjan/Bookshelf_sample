<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'

const store = useBookStore()
const router = useRouter()

const newTitle = ref('')
const newAuthor = ref('')

function handleAdd() {
    if (!newTitle.value.trim() || !newAuthor.value.trim()) return
    store.addBook(newTitle.value.trim(), newAuthor.value.trim())
    newTitle.value = ''
    newAuthor.value = ''
}

function goToBook(id) {
    router.push({ name: 'book', params: { id } })
}
</script>

<template>
    <main>
        <h1>Moja polica s knjigama</h1>
        <p>Pročitano: {{ store.readCount }} / {{ store.books.length }}</p>

        <!-- Forma za dodavanje -->
        <div>
            <input v-model="newTitle" placeholder="Naslov" />
            <input v-model="newAuthor" placeholder="Autor" />
            <button @click="handleAdd">Dodaj</button>
        </div>

        <!-- Lista knjiga -->
        <ul>
            <li v-for="book in store.books" :key="book.id">
                <span>{{ book.read ? '✅' : '📖' }}</span>
                <strong>{{ book.title }}</strong> – {{ book.author }}
                <button @click="goToBook(book.id)">Detalji</button>
                <button @click="store.removeBook(book.id)">Obriši</button>
            </li>
        </ul>

        <p v-if="store.books.length === 0">Nema knjiga. Dodaj prvu!</p>
    </main>
</template>