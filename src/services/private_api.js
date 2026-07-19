import axios from 'axios'

const private_api = axios.create({
    baseURL: "http://localhost:3005/api",
    withCredentials: true
});
private_api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config;
})

private_api.interceptors.response.use((response) => response, async (error) => {
    const originalRequest = error.config

    if (originalRequest?.url?.includes('/validate')) {
        return Promise.reject(error)
    }
    if (error?.response?.status === 401 && !originalRequest?._retry) {
        originalRequest._retry = true
        try {

        } catch (error) {
            return Promise.reject(error)
        }
    }
})