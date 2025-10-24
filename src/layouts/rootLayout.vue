<script setup>
import Navbar from '../components/Navbar.vue';

</script>

<template>
    <div class="h-screen flex flex-col">
        <Navbar />
        <router-view />
    </div>
</template>

<style scoped></style>
