import api from "@/lib/api";

export const onboardingService = {
    // Get all onboarding plans
    getAll: (params = {}) => {
        return api.get("/onboarding/plans", { params });
    },

    // Get single onboarding plan
    getOne: (id) => {
        return api.get(`/onboarding/plans/${id}`);
    },

    // Get list for dropdowns
    getList: () => {
        return api.get("/onboarding/plans/list");
    },

    // Create new onboarding plan
    create: (data) => {
        return api.post("/onboarding/plans", data);
    },

    // Update onboarding plan
    update: (id, data) => {
        return api.put(`/onboarding/plans/${id}`, data);
    },

    // Delete onboarding plan
    delete: (id) => {
        return api.delete(`/onboarding/plans/${id}`);
    },

    // Get onboarding checklist for an employee
    getChecklist: (planId) => {
        return api.get(`/onboarding/plans/${planId}/checklist`);
    },

    // Update task status
    updateTaskStatus: (planId, taskId, status) => {
        return api.put(`/onboarding/plans/${planId}/tasks/${taskId}/status`, { status });
    },

    // Complete onboarding plan
    completePlan: (planId) => {
        return api.post(`/onboarding/plans/${planId}/complete`);
    },

    // Export onboarding plans
    export: () => {
        return api.get("/onboarding/plans/export", {
            responseType: "blob",
        });
    },
};
