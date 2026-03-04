import { useEffect, useState } from "react";
import { getMaterials } from "../api/materials";
import type { Material } from "../types/materials";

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
    function getErrorMessage(error: unknown): string {
        if (error instanceof Error) return error.message;
        return "Error desconegut";
    }
    return { materials, loading, error };
}