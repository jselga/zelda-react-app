import { useEffect, useState } from "react";
import { createMaterial, deleteMaterial, getMaterials, updateMaterial } from "../api/materials";
import type { Material } from "../types/materials";
import type { MaterialFormData } from "../schemas/materialSchema";
import { formToPayload } from "../utils/materialMapper";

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
    async function addMaterial(data: MaterialFormData): Promise<Material> {
        try {
            const payload = formToPayload(data)
            const created = await createMaterial(payload);
            setMaterials((prev) => [...prev, created]);
            setError(null);
            return created;
        } catch (err: unknown) {
            const msg = getErrorMessage(err);
            setError(msg);
            throw new Error(msg)

        }
    }
    async function editMaterialById(id: string, data: MaterialFormData): Promise<Material> {
        try {
            const payload = formToPayload(data)
            const updated = await updateMaterial(id, payload);
            setMaterials((prev) => prev.map((material) => (material._id) === id ? updated : material));
            setError(null);
            return updated;
        } catch (err: unknown) {
            const msg = getErrorMessage(err);
            setError(msg);
            throw new Error(msg)
        }
    }
    async function removeMaterial(id: string) {
        await deleteMaterial(id);
        setMaterials((prev) => prev.filter((material) => (material._id !== id))
        );

    }
    function getErrorMessage(error: unknown): string {
        if (error instanceof Error) return error.message;
        return "Error desconegut";
    }
    return { materials, addMaterial, editMaterialById,removeMaterial, loading, error };
}