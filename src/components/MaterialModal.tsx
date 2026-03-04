import type { Material } from "../types/materials";

type Props = {
  material: Material | null;
  mode: "view" | "edit" | "create" | null;
  onClose: () => void;
  onRequestEdit: () => void;
};

export default function MaterialModal({
  material,
  mode,
  onClose,
  onRequestEdit,
}: Props) {
  const isView = mode === "view";
  const isEdit = mode === "edit";
  const isCreate = mode === "create";
  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {isView && material?.name}
                {isEdit && `Editar ${material?.name}`}
                {isCreate && "Crear nou material"}
              </h5>

              <button type="button" className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
              {isView ? (
                <>
                  <p className="text-danger">{material?.id_num}</p>
                  <img src={material?.image} className="img-fluid mb-3" />
                  <p>{material?.description}</p>
                  <p>
                    <b>Cocina: </b>
                    {material?.cooking_effect}
                  </p>
                  <p>
                    {(material?.hearts_recovered ?? 0) == 0 ? (
                    <b>💔</b>):(<b>♥️</b>)} {material?.hearts_recovered}
                  </p>
                  <p>
                    <b>Lugares Comunes: </b>{" "}
                    {material?.common_locations.join(", ")}
                  </p>
                </>
              ) : (
                <div>En mode edit o create</div>
              )}
            </div>
            <div className="modal-footer">
              {isView && (
                <button className="btn btn-warning" onClick={onRequestEdit}>
                  Editar
                </button>
              )}

              {(isEdit || isCreate) && (
                <button className="btn btn-success">Guardar</button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}
