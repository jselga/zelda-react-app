import { useForm } from "react-hook-form";
import {
  materialSchema,
  type MaterialFormData,
} from "../schemas/materialSchema";
import type { Material } from "../types/materials";
import { getMaterialDefaults } from "../utils/materialFormDefaults";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

type Props = {
  material: Material | null;
  mode: "view" | "edit" | "create" | null;
  onClose: () => void;
  onCreate: (data: MaterialFormData) => Promise<void> | void;
  onUpdate: (id: string, data: MaterialFormData) => Promise<void> | void;
  onRequestEdit: () => void;
};

export default function MaterialModal({
  material,
  mode,
  onClose,
  onCreate,
  onUpdate,
  onRequestEdit,
}: Props) {
  const isView = mode === "view";
  const isEdit = mode === "edit";
  const isCreate = mode === "create";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MaterialFormData>({
    resolver: zodResolver(materialSchema),
    defaultValues: getMaterialDefaults(material),
    mode: "onTouched",
  });
  useEffect(() => {
    reset(getMaterialDefaults(material));
  }, [material, mode, reset]);
  async function onSubmit(data: MaterialFormData) {
    return;
  }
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
                      <b>💔</b>
                    ) : (
                      <b>♥️</b>
                    )}{" "}
                    {material?.hearts_recovered}
                  </p>
                  <p>
                    <b>Lugares Comunes: </b>{" "}
                    {material?.common_locations.join(", ")}
                  </p>
                </>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} id="material-form">
                  <div className="mb-3">
                    <label className="form-label">Nom</label>
                    <input className="form-control" {...register("name")} />
                    {errors.name && (
                      <div className="text-danger mt-1">{errors.name.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Descripció</label>
                    <textarea className="form-control" rows={4} {...register("description")} />
                    {errors.description && (
                      <div className="text-danger mt-1">{errors.description.message}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Imatge (URL)</label>
                    <input className="form-control" {...register("image")} />
                    {errors.image && (
                      <div className="text-danger mt-1">{errors.image.message}</div>
                    )}
                  </div>

                  {/* Repeteix el patró pels altres 4 camps */}
                </form>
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
