import axios from "axios";
export const zeldaapi = axios.create({
    baseURL: "/api",
})