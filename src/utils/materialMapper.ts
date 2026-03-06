import type { MaterialFormData } from "../schemas/materialSchema";
import type { MaterialPayload } from "../types/materialPayload";

export function formToPayload(data: MaterialFormData): MaterialPayload {
  return {
    category: "materials",
    name: data.name,
    description: data.description,
    common_locations: data.common_locations_text
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    cooking_effect: data.cooking_effect,
    hearts_recovered: data.hearts_recovered,
    id_num: data.id_num,
    image: data.image,
  };
}