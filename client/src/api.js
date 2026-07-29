import axios from "axios";

const api = axios.create({

    // On Vercel the Express API is deployed as a serverless function in this project.
    baseURL: import.meta.env.VITE_API || "/api",

    withCredentials: true,

});

export default api;
