import type { Material } from "../types/materials";

type Props = {
  material: Material;
  onClose: () => void;
};

export default function MaterialModal({ material,onClose}: Props) {
  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{material.name}</h5>
              
              
            
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>
            <div className="modal-body">
                <p className="text-danger">{material.id_num}</p>
              <img src={material.image} className="img-fluid mb-3" />
              <p>{material.description}</p>
                <p><b>Cocina: </b>{material.cooking_effect}</p>
              <p><b>♥️</b> {material.hearts_recovered}</p>
              <p><b>Lugares Comunes: </b> {material.common_locations.join(', ')}</p>
              
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}
