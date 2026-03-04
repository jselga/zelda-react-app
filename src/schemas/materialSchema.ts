import { z } from "zod";
const MIN_CHAR = [2, 10];
export const materialSchema = z.object({
    name: z.string().min(MIN_CHAR[0], `Mínim ${MIN_CHAR[0]} caràcters`),
    description: z.string().min(MIN_CHAR[1], `Mínim ${MIN_CHAR[1]} caràcters`),
    common_locations: z.array(z.string()).min(1,"Cal amenys una localització"),
    cooking_effect: z.string().min(MIN_CHAR[1], `Mínim ${MIN_CHAR[1]} caràcters`),
    hearts_recovered: z.coerce.number().nonnegative("Ha de ser un número postiu o zero"),
    id_num: z.coerce.number().int().positive("Ha de ser un número enter positiu"),
    image: z.url("Ha de ser una URL vàlida"),
});

export type MaterialFormData = z.infer<typeof materialSchema>;