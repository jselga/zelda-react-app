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
  onDelete: (id: string) => Promise<void> | void;
  onRequestEdit: () => void;
};

export default function MaterialModal({
  material,
  mode,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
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
  const onInvalid = (formErrors: unknown) => {
    console.log("FORM INVALID", formErrors);
  };
  async function onSubmit(data: MaterialFormData) {
    // const payload = {
    //   ...data,
    //   common_locations: data.common_locations_text
    //     .split("\n")
    //     .map((loc) => loc.trim())
    //     .filter(Boolean),
    // };
    console.log("SUBMIT DATA", data, "MODE:", mode);
    if (isCreate) {
      await onCreate(data);
      return;
    }
    if (isEdit && material) {
      await onUpdate(material?._id, data);
      return;
    }
  }



  return (
    <>
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title hylia-text text-gold">
                {isView && material?.name}
                {isEdit && `Editar ${material?.name}`}
                {isCreate && "Crear nuevo material"}
              </h5>

              <button type="button" className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
              {isView ? (
                <>
                  <p className="hylia-text text-danger">{material?.id_num}</p>
                  <img src={material?.image} className="img-fluid mb-3" />
                  <p>{material?.description}</p>
                  <p>
                    <b className="hylia-text text-gold">Cocina: </b>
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
                    <b className="hylia-text text-gold"> Lugares Comunes: </b>{" "}
                    {material?.common_locations.join(",")}
                  </p>
                </>
              ) : (
                // <form
                //   onSubmit={handleSubmit(onSubmit, onInvalid)}
                //   id="material-form"
                // >
                //   <div className="mb-3">
                //     <label className="form-label">ID</label>
                //     <input
                //       type="number"
                //       placeholder="ID oficial de BOTW"
                //       className="form-control"
                //       {...register("id_num")}
                //     />
                //     {errors.id_num && (
                //       <div className="text-danger mt-1">
                //         {errors.id_num.message}
                //       </div>
                //     )}
                //     <label className="form-label">Nombre</label>
                //     <input className="form-control" {...register("name")} />
                //     {errors.name && (
                //       <div className="text-danger mt-1">
                //         {errors.name.message}
                //       </div>
                //     )}
                //   </div>

                //   <div className="mb-3">
                //     <label className="form-label">Descripción</label>
                //     <textarea
                //       className="form-control"
                //       rows={4}
                //       {...register("description")}
                //     />
                //     {errors.description && (
                //       <div className="text-danger mt-1">
                //         {errors.description.message}
                //       </div>
                //     )}
                //   </div>
                //   <div className="mb-3">
                //     <label className="form-label">💗</label>
                //     <input
                //       type="number"
                //       step="0.5"
                //       className="form-control"
                //       {...register("hearts_recovered")}
                //     />
                //     {errors.hearts_recovered && (
                //       <div className="text-danger mt-1">
                //         {errors.hearts_recovered.message}
                //       </div>
                //     )}
                //   </div>
                //   <div className="mb-3">
                //     <label className="form-label">Cocina</label>
                //     <input
                //       className="form-control"
                //       {...register("cooking_effect")}
                //     />
                //     {errors.cooking_effect && (
                //       <div className="text-danger mt-1">
                //         {errors.cooking_effect.message}
                //       </div>
                //     )}
                //   </div>
                //   <div className="mb-3">
                //     <label className="form-label">Lugares Comunes</label>
                //     <textarea
                //       className="form-control"
                //       rows={4}
                //       {...register("common_locations_text")}
                //     />
                //     {errors.common_locations_text && (
                //       <div className="text-danger mt-1">
                //         {errors.common_locations_text.message}{" "}
                //       </div>
                //     )}
                //     <small className="form-text text-muted">
                //       Escribe cada lugar en una linea.
                //     </small>
                //   </div>
                //   <div className="mb-3">
                //     <label className="form-label">Imagen (URL)</label>
                //     <input className="form-control" {...register("image")} />
                //     {errors.image && (
                //       <div className="text-danger mt-1">
                //         {errors.image.message}
                //       </div>
                //     )}
                //   </div>
                //   <div className="mb-3"></div>
                // </form>
                <form id="material-form" onSubmit={handleSubmit(onSubmit,onInvalid)}>
                  <div className="row g-4">
                    <div className="col-12 col-lg-4">
                      <div className="detail-side-panel h-100">
                        <div className="mb-3">
                          <label className="form-label form-label-zelda">
                            ID
                          </label>
                          <input
                            type="number"
                            className="form-control"
                            {...register("id_num")}
                          />
                                              {errors.id_num && (
                      <div className="text-danger mt-1">
                        {errors.id_num.message}
                      </div>
                    )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label form-label-zelda">
                            💗 Corazones
                          </label>
                          <input
                            type="number"
                            step="0.5"
                            className="form-control"
                            {...register("hearts_recovered", {
                              valueAsNumber: true,
                            })}
                          />
                        </div>
                            {im}
                        {/* <div className="detail-image-panel text-center">
                          <img
                            src=
                            alt="Preview"
                            className="img-fluid"
                          />
                        </div> */}
                      </div>
                    </div>

                    <div className="col-12 col-lg-8">
                      <div className="mb-3">
                        <label className="form-label form-label-zelda">
                          Nombre
                        </label>
                        <input className="form-control" {...register("name")} />
                      </div>

                      <div className="mb-3">
                        <label className="form-label form-label-zelda">
                          Cocina
                        </label>
                        <input
                          className="form-control"
                          {...register("cooking_effect")}
                        />
                      </div>



                      <div className="mb-3">
                        <label className="form-label form-label-zelda">
                          Lugares comunes
                        </label>
                        <textarea
                          className="form-control"
                          rows={3}
                          {...register("common_locations_text")}
                        />
                        <div className="form-text">
                          Escribe cada lugar en una línea.
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label form-label-zelda">
                          Descripción
                        </label>
                        <textarea
                          className="form-control"
                          rows={5}
                          {...register("description")}
                        />
                      </div>
                                            <div className="mb-3">
                        <label className="form-label form-label-zelda">
                          Imagen (URL)
                        </label>
                        <input
                          className="form-control"
                          {...register("image")}
                        />
                      </div>
                    </div>
                  </div>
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
                <button
                  type="submit"
                  form="material-form"
                  className="btn btn-success"
                >
                  Guardar
                </button>
                // <button type="button"  className="btn btn-success" onClick={()=>console.log("click guardar")}>Guardar</button>
              )}
              {material && (mode === "view" || mode === "edit") && (
                <button
                  type="button"
                  className="btn btn-danger me-auto"
                  onClick={async () => {
                    const confirmDelete = window.confirm(
                      `Segur que vols eliminar "${material.name}"?`,
                    );
                    if (!confirmDelete) return;
                    await onDelete(material._id);
                  }}
                >
                  Eliminar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}
