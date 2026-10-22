import axios from "axios";
export const zeldaapi = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001' ,
})