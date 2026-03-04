import type { Material } from '../types/materials';
import { zeldaapi } from './zeldaApi';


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

