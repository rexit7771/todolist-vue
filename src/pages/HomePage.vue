<script setup>
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/userStore';
import { onMounted, ref } from 'vue';

const userStore = useUserStore();
const dummyUrl = import.meta.env.VITE_DUMMY_URL;
const router = useRouter();
const todos = ref([]);
const token = localStorage.getItem("token");

const fetchToDo = async () => {
    if (!userStore.userData && token) await userStore.getUserByToken(token);

    if (userStore.userData) {
        const response = await fetch(`${dummyUrl}/todos/user/${userStore.userData.id}`);
        const resBody = await response.json();
        todos.value = resBody.todos;
    }
}

onMounted(() => {
    fetchToDo();
})

</script>

<template>
    <div class="bg-base-200 h-screen">
        <div class="border ps-5">
            <h1 class="text-5xl font-bold">To Do</h1>
            <ul v-if="todos && todos.length" class="list-disc text-left">
                <li v-for="todo in todos" :key="todo.id">
                    {{ todo.todo }}
                </li>
            </ul>
            <p v-else>Tidak ada todo.</p>
        </div>
    </div>
</template>