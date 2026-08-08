import api from "../api/axios";

export const getAdminDashboard = async () => {

    const response = await api.get(
        "/admin/dashboard"
    );

    return response.data;

};
export const getAdminExpenses = async (
    search = "",
    status = ""
) => {

    const response = await api.get(
        "/admin/expenses",
        {
            params: {
                search,
                status,
            },
        }
    );

    return response.data;

};