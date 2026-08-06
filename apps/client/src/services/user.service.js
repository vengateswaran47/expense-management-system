import api from "../api/axios";

export const getUsers = async () => {

    const response = await api.get(
        "/admin/users"
    );

    return response.data;

};
export const getUserById = async (userId) => {

    const response = await api.get(
        `/admin/users/${userId}`
    );

    return response.data;

};
export const activateUser = async (userId) => {

    const response = await api.patch(

        `/admin/users/${userId}/status`,

        {
            isActive: true,
        }

    );

    return response.data;

};
export const deactivateUser = async (userId) => {

    const response = await api.patch(

        `/admin/users/${userId}/status`,

        {
            isActive: false,
        }

    );

    return response.data;

};
export const updateUserRole = async (userId, role) => {

    const response = await api.patch(

        `/admin/users/${userId}/role`,

        {
            role,
        }

    );

    return response.data;

};
export const createUser = async (userData) => {

    const response = await api.post(

        "/admin/users",

        userData

    );

    return response.data;

};
export const resetUserPassword = async (

    userId,

    password

) => {

    const response = await api.patch(

        `/admin/users/${userId}/reset-password`,

        {

            password,

        }

    );

    return response.data;

};