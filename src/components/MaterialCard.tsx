import type { Material } from "../types/materials";


type Props = {
    material: Material;
    onClick: () => void;
}

export function MaterialCard({material,onClick}: Props) {
  return (
<article className="material-card h-100" onClick={onClick}>

      <div className="material-card-image-wrap">
        
        <img
          src={material.image}
          alt={material.name}
          className="material-card-image"
        />
      </div>

      <div className="p-3 text-center">
        <p className="material-card-id mb-1 hylia-text">{material.id_num}</p>
        <h3 className="material-card-title hylia-text text-gold">{material.name}</h3>
      </div>

    </article>
  )
}

