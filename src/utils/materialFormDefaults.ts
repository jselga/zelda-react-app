import type { Material } from "../types/materials";
import type { MaterialFormData } from "../schemas/materialSchema";

export function getMaterialDefaults(material: Material | null): MaterialFormData {
    return {
        name: material?.name ?? "",
        description: material?.description ?? "",
        common_locations: material?.common_locations ?? [],
        cooking_effect: material?.cooking_effect ?? "",
        hearts_recovered: material?.hearts_recovered ?? 0,
        id_num: material?.id_num ?? 0,
        image: material?.image ?? "",
    };
}