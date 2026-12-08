const TOKEN_STORAGE_KEY = "user_token";

export const saveToken = (token) => {
    if (!token) {
        clearToken();
        return;
    }
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const getToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);

export const clearToken = () => localStorage.removeItem(TOKEN_STORAGE_KEY);
