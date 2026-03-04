import axios from "axios";
export const zeldaapi = axios.create({
    baseURL: "http://localhost:3001",
})