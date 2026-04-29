<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
    <nav>
        <RouterLink to="/">📚 BookShelf</RouterLink>
    </nav>
    <RouterView />
</template>

<style scoped>
nav {
    padding: 1rem;
    border-bottom: 1px solid #ccc;
}
a.router-link-exact-active {
    font-weight: bold;
}
</style>