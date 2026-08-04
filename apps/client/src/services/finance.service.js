import api from "../api/axios";

export const getManagerApprovedExpenses = async () => {

    const response = await api.get(
        "/finance/expenses"
    );

    return response.data;

};