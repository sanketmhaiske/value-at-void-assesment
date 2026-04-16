'use client';

import axios from 'axios';

export const axiosClientWithToken = axios.create({
    baseURL: process.env.API_URL as string,
    timeout: 10000,
});

export const axiosClient = axios.create({
    baseURL: process.env.API_URL as string,
    timeout: 10000,
});

axiosClientWithToken.interceptors.request.use((config) => {
    const token = localStorage.getItem('token') as string;
    if (token) {
        config.headers.Authorization = `${token}`;
    }
    return config;
}, (error) => Promise.reject(error));