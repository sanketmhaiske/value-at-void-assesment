'use client'
import { axiosClientWithToken } from "./apiHandler";

export const jobService = {
    postJob: async (body: any) => {
        const response = await axiosClientWithToken.post(`/job/post`, { body });
        return response.data;
    },
    updateJob: async (body: any) => {
        const response = await axiosClientWithToken.put(`/job/update`, { body });
        return response.data;
    },
    getJobs: async () => {
        const response = await axiosClientWithToken.get(`/job/get?reqType=all`);
        return response.data;
    },
    getJobById: async (id: string) => {
        const response = await axiosClientWithToken.get(`/job/get?reqType=by-id&id=${id}`);
        return response.data;
    },
    deleteJob: async (id: string) => {
        const response = await axiosClientWithToken.delete(`/job/delete?jobId=${id}`);
        return response.data;
    }
};