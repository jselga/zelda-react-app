import type { Material } from '../types/materials';
import { MaterialCard } from './MaterialCard';
type Props = {
    materials: Material[];
    onSelect:(material:Material) => void;
}

export default function MaterialGrid({materials,onSelect}: Props) {
  return (
<div className="container mt-4">
  <div className="row g-4">
    {materials.map(material => (
      <div 
      className="col-12 col-sm-6 col-lg-4 col-xl-3"
       key={material._id}>
        <MaterialCard 
        material={material} 
        onClick={()=>onSelect(material)}  />
      </div>
    ))}
  </div>
</div>
  )
}