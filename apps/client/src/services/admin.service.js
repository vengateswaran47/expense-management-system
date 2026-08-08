import api from "../api/axios";

export const getAdminDashboard = async () => {

    const response = await api.get(
        "/admin/dashboard"
    );

    return response.data;

};
export const getAdminExpenses = async (
    search = ""
) => {

    const response = await api.get(
        "/admin/expenses",
        {
            params: {
                search,
            },
        }
    );

    return response.data;

};