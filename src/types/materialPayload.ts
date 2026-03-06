export type MaterialPayload = {
  category: "materials";
  name: string;
  description: string;
  common_locations: string[];
  cooking_effect: string;
  hearts_recovered: number;
  id_num: number;
  image: string;
};