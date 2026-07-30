const TOKEN_KEY = "accessToken";

export const saveToken = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
};
const USER_KEY = "loggedInUser";

export const saveUser = (user) => {

    localStorage.setItem(
        USER_KEY,
        JSON.stringify(user)
    );

};

export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
    localStorage.removeItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
    return !!getToken();
};
export const logout = () => {
    removeToken();
};