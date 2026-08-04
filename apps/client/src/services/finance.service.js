import api from "../api/axios";

export const getManagerApprovedExpenses = async () => {

    const response = await api.get(
        "/finance/expenses"
    );

    return response.data;

};

export const getFinanceExpense = async (expenseId) => {

    const response = await api.get(
        `/finance/expenses/${expenseId}`
    );

    return response.data;

};
export const approveFinanceExpense = async (expenseId) => {

    const response = await api.patch(

        `/finance/expenses/${expenseId}/approve`

    );

    return response.data;

};
export const rejectFinanceExpense = async (expenseId) => {

    const response = await api.patch(

        `/finance/expenses/${expenseId}/reject`

    );

    return response.data;

};
export const reimburseExpense = async (expenseId) => {

    const response = await api.patch(

        `/finance/expenses/${expenseId}/reimburse`

    );

    return response.data;

};