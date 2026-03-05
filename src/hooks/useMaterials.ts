import { useEffect, useState } from "react";
import { createMaterial, getMaterials } from "../api/materials";
import type { Material } from "../types/materials";
import type { MaterialFormData } from "../schemas/materialSchema";
export function useMaterials() {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function load() {
            try {
                setLoading(true);
                const data = await getMaterials();
                setMaterials(data);
            } catch (err: unknown) {
                setError(getErrorMessage(err));
            } finally {
                setLoading(false);
            }
        }

        load();
    }, []);
    async function addMaterial(data: MaterialFormData):Promise<Material> {
        try {
            const created = await createMaterial({...data,category:"materials"});
            setMaterials((prev) => [created, ...prev]);
            setError(null);
            return created; // o prev.concat(created)
        } catch (err: unknown) {
            const msg = getErrorMessage(err);
            setError(msg);
            throw new Error(msg)

        }
    }
    function getErrorMessage(error: unknown): string {
        if (error instanceof Error) return error.message;
        return "Error desconegut";
    }
    return { materials, addMaterial, loading, error };
}