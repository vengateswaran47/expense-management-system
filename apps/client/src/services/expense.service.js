import api from "../api/axios";

export const getDashboardSummary = async () => {

    const response = await api.get(
        "/expenses/dashboard-summary"
    );

    return response.data;

};

export const getExpenses = async (search = "") => {

    const response = await api.get(
        "/expenses/my-expenses",
        {
            params: {
                search,
            },
        }
    );

    return response.data;

};