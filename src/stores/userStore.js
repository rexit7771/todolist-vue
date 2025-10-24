import { defineStore } from "pinia";

const dummyUrl = import.meta.env.VITE_DUMMY_URL;

export const useUserStore = defineStore('user', {
    state: () => ({
        username: "",
        password: "",
        userData: null
    }),
    actions: {
        async login(username, password) {
            try {
                const response = await fetch(`${dummyUrl}/user/login`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username, password }),
                    // credentials: 'include'
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || "Login Failed")
                }

                const data = await response.json();
                this.userData = data;
                return
            } catch (error) {
                throw error;
            }
        },

        async getUserByToken(token) {
            try {
                const response = await fetch(`${dummyUrl}/user/me`, {
                    method: "GET",
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                });

                const resBody = await response.json();
                this.userData = resBody;
                return;
            } catch (error) {
                throw error;
            }
        }
    }
})