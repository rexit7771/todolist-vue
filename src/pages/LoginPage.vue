<script setup>
import { ref } from "vue";
import { useUserStore } from "../stores/userStore";
import { useRouter } from "vue-router";

const username = ref("emilys");
const password = ref("emilyspass");
const userStore = useUserStore();
const router = useRouter();

const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const result = await userStore.login(username.value, password.value);
        console.log("Login sukses:", result);
        localStorage.setItem("token", result.accessToken);
        router.replace("/");
    } catch (error) {
        console.error("Login gagal:", error.message);
    }
};
</script>

<template>
    <div class="hero min-h-screen bg-base-200">
        <div class="hero-content flex-col">
            <h1 class="text-5xl font-bold">Login</h1>
            <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div class="card-body">
                    <fieldset class="fieldset">
                        <label class="label">username</label>
                        <input type="text" class="input" v-model="username" placeholder="username" />
                        <label class="label">Password</label>
                        <input type="password" class="input" placeholder="Password" v-model="password" />
                        <button class="btn btn-neutral mt-4" @click="handleLogin">Login</button>
                    </fieldset>
                </div>
            </div>
        </div>
    </div>
</template>