import type { Material } from "../types/materials";

type Props = {
  materials: Material[];
}

export default function MaterialList({ materials }: Props) {
  return (
    <div>

      {materials.map(material => (
        <div key={material._id}>
          <h4 style={{color: "red"}}>{material.id_num}</h4>
          <h3>{material.name}</h3>
          <p>{material.description}</p>
          
          <p>{material.hearts_recovered}</p>
            <img src={material.image} alt={material.name} />
            <p>Donde se encuentran: {material.common_locations.join(", ")}</p>
                <p>Efecto al cocinar: {material.cooking_effect}</p>

        </div>
      ))}
    </div>
  );
}