import api from "../api/axios";

export const login = async (credentials) => {
    const response = await api.post(
        "/auth/login",
        credentials
    );

    return response.data;
};
export const getProfile = async () => {

    const response = await api.get(
        "/auth/profile"
    );

    return response.data;

};
export const updateProfile = async (

    profileData

) => {

    const response = await api.put(

        "/auth/profile",

        profileData

    );

    return response.data;

};
export const changePassword = async (

    passwordData

) => {

    const response = await api.put(

        "/auth/change-password",

        passwordData

    );

    return response.data;

};
export const uploadProfileImage =
async (formData) => {

    const response = await api.put(

        "/auth/profile/image",

        formData,

        {

            headers: {

                "Content-Type":
                    "multipart/form-data",

            },

        }

    );

    return response.data;

};