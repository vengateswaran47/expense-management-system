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

export const createExpense = async (formData) => {

    const expenseData = new FormData();

    expenseData.append("title", formData.title);

    expenseData.append("description", formData.description);

    expenseData.append("amount", formData.amount);

    expenseData.append("expenseDate", formData.expenseDate);

    expenseData.append("category", formData.category);

    if (formData.receipt) {

        expenseData.append(
            "receipt",
            formData.receipt
        );

    }

    const response = await api.post(

        "/expenses",

        expenseData,

        {

            headers: {

                "Content-Type":
                    "multipart/form-data",

            },

        }

    );

    return response.data;

};

export const getExpenseById = async (expenseId) => {

    const response = await api.get(
        `/expenses/${expenseId}`
    );

    return response.data;

};

export const updateExpense = async (expenseId, formData) => {

    const expenseData = new FormData();

    expenseData.append("title", formData.title);

    expenseData.append("description", formData.description);

    expenseData.append("amount", formData.amount);

    expenseData.append("expenseDate", formData.expenseDate);

    expenseData.append("category", formData.category);

    if (formData.receipt) {

        expenseData.append(
            "receipt",
            formData.receipt
        );

    }

    const response = await api.put(

        `/expenses/${expenseId}`,

        expenseData,

        {

            headers: {

                "Content-Type":
                    "multipart/form-data",

            },

        }

    );

    return response.data;

};

export const deleteExpense = async (expenseId) => {

    const response = await api.delete(
        `/expenses/${expenseId}`
    );

    return response.data;

};
export const submitExpense = async (expenseId) => {

    const response = await api.patch(
        `/expenses/${expenseId}/submit`
    );

    return response.data;

};