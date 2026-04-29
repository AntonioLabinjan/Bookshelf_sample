import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBookStore = defineStore('bookStore', () => {

    // STATE
    const books = ref([
        { id: 1, title: 'Zločin i kazna', author: 'Dostojevski', read: true },
        { id: 2, title: 'Mali princ', author: 'Saint-Exupéry', read: false },
    ])

    // GETTER
    const readCount = computed(() => books.value.filter(b => b.read).length)

    // ACTIONS
    function addBook(title, author) {
        const newId = books.value.length
            ? Math.max(...books.value.map(b => b.id)) + 1
            : 1
        books.value.push({ id: newId, title, author, read: false })
    }

    function toggleRead(id) {
        const book = books.value.find(b => b.id === id)
        if (book) book.read = !book.read
    }

    function removeBook(id) {
        books.value = books.value.filter(b => b.id !== id)
    }

    return { books, readCount, addBook, toggleRead, removeBook }

}, { persist: true })  // localStorage perzistencija