import api from "../api/axios";

export const getManagerDashboard = async () => {

    const response = await api.get(
        "/manager/dashboard"
    );

    return response.data;

};

export const getSubmittedExpenses = async () => {

    const response = await api.get(
        "/manager/expenses"
    );

    return response.data;

};