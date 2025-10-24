<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();
const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
}
</script>

<template>
    <div class="navbar bg-base-100 shadow-sm flex items-center px-4 py-2 gap-4">
        <a class="btn btn-ghost text-xl mr-4">To do list</a>
        <router-link class="nav-link" to="/">Home</router-link>
        <div class="flex justify-end w-full me-2">
            <button class="btn bg-red-700 hover:bg-red-600" @click="handleLogout">Logout</button>
        </div>
    </div>
</template>