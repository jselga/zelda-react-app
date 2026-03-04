import type { Material } from "../types/materials";


type Props = {
    material: Material;
    onClick: () => void;
}

export function MaterialCard({material,onClick}: Props) {
  return (
<div className="card h-100">
  <img src={material.image} className="card-img-top" />
  <div className="card-body">
    <h5 className="card-title">{material.name}</h5>
    <p className="card-text">{material.id_num}</p>
    <a href="#" className="btn btn-primary" onClick={onClick}>Ver detalles</a>
  </div>
</div>
  )
}

