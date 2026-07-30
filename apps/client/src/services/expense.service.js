import api from "../api/axios";

export const getDashboardSummary = async () => {

    const response = await api.get(
        "/expenses/dashboard-summary"
    );

    return response.data;

};

export const getExpenses = async (filters = {}) => {

    const response = await api.get(
        "/expenses/my-expenses",
        {
            params: filters,
        }
    );

    return response.data;

};

export const createExpense = async (expenseData) => {

    const response = await api.post(
        "/expenses",
        expenseData
    );

    return response.data;

};