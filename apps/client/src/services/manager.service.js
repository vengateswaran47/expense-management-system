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

export const approveExpense = async (expenseId) => {

    const response = await api.patch(

        `/manager/expenses/${expenseId}/approve`

    );

    return response.data;

};

export const rejectExpense = async (expenseId) => {

    const response = await api.patch(

        `/manager/expenses/${expenseId}/reject`

    );

    return response.data;

};