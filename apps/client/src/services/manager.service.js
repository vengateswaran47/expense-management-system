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
export const getExpenseForReview = async (expenseId) => {

    const response = await api.get(
        `/expenses/${expenseId}`
    );

    return response.data;

};