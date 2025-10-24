import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import HelloWorld from "../components/HelloWorld.vue";
import LoginPage from "../pages/LoginPage.vue";
import RootLayout from "../layouts/rootLayout.vue";
import { commonAlert } from "../helpers/swal";


const routes = [
    {
        path: '/',
        component: RootLayout,
        beforeEnter: () => {
            const token = localStorage.getItem("token");
            if (!token) {
                commonAlert({ title: "Anda harus login terlebih dahulu" })
                return { path: "/login" };
            }
        },
        children: [
            { path: "", component: HomePage }
        ]
    },
    {
        path: '/login',
        component: LoginPage,
        beforeEnter: () => {
            const token = localStorage.getItem("token");
            if (token) {
                commonAlert({ title: "Anda sudah melakukan login", icon: "info" })
                return { path: "/" }
            }
        }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router