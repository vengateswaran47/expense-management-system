import api from "../api/axios";

export const getAdminDashboard = async () => {

    const response = await api.get(
        "/admin/dashboard"
    );

    return response.data;

};
export const getAdminExpenses = async (
    search = "",
    status = "",
    employeeId = ""
) => {

    const response = await api.get(
        "/admin/expenses",
        {
            params: {
                search,
                status,
                employeeId,
            },
        }
    );

    return response.data;

};
export const getAdminExpenseById = async (
    expenseId
) => {

    const response = await api.get(
        `/admin/expenses/${expenseId}`
    );

    return response.data;

};