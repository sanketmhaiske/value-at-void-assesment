'use client'
import { axiosClient } from "./apiHandler";

export const authService = {
    signUp: async (fd: FormData) => {
        const response = await axiosClient.post(`/auth?reqType=signup`, fd);
        return response.data;
    },
    login: async (fd: FormData) => {
        const response = await axiosClient.post(`/auth?reqType=login`, fd);
        return response.data;
    },
    validateGoogleUser: async (accessToken: string) => {
        const response = await axiosClient.post(`/auth?reqType=google`, { accessToken });
        return response.data;
    }
};