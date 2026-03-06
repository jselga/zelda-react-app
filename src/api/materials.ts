import axios from 'axios';
import type { Material } from '../types/materials';
import { zeldaapi } from './zeldaApi';
import type { MaterialPayload } from '../types/materialPayload';
//El Payload en serveix per definir el tipus més enllà de les controlades pel formulari, 
// aquest cas tenim category que no es posa al formulari, quan creem o actualitzem materials ja ve implicit


// GET
export const getMaterials = async (): Promise<Material[]> => {
  try {
    const response = await zeldaapi.get<Material[]>(`/materials`);
    return response.data;
  } catch (error) {
    console.error('Error fetching materials:', error);
    throw error;
  }
};
export const getMaterial = async (id: string): Promise<Material> => {
  try {
    const response = await zeldaapi.get<Material>(`/materials/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching material:', error);
    throw error;
  }
};
//POST
export const createMaterial = async (material: MaterialPayload): Promise<Material> => {
  try {
    const res = await zeldaapi.post(`/materials`, material);
    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      console.log("AXIOS ERROR status:", err.response?.status);
      console.log("AXIOS ERROR data:", err.response?.data);
      const status = err.response?.status;
      const serverMsg =
        (err.response?.data as any)?.message ??
        (err.response?.data as any)?.error ??
        err.message;

      throw new Error(`POST /materials (${status ?? "no-status"}): ${serverMsg}`);
    }
    throw err;
  }
}
//PUT
export const updateMaterial = async (id: string, material: MaterialPayload): Promise<Material> => {
  try {
    const res = await zeldaapi.put(`/materials/db/${id}`, material);
    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      console.log("PUT status:", err.response?.status);
      console.log("PUT ERROR data:", err.response?.data);
      const status = err.response?.status;
      const serverMsg =
        (err.response?.data as any)?.message ??
        (err.response?.data as any)?.error ??
        err.message;

      throw new Error(`PUT /materials (${status ?? "no-status"}): ${serverMsg}`);
    }
    throw err;
  }
}
//DELETE
export const deleteMaterial = async (id: string): Promise<void> => {
  await zeldaapi.delete(`/materials/db/${id}`)
}