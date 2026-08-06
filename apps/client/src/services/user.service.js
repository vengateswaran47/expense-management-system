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