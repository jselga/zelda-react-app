                <form
                  onSubmit={handleSubmit(onSubmit, onInvalid)}
                  id="material-form"
                >
                  <div className="mb-3">
                    <label className="form-label">ID</label>
                    <input
                      type="number"
                      placeholder="ID oficial de BOTW"
                      className="form-control"
                      {...register("id_num")}
                    />
                    {errors.id_num && (
                      <div className="text-danger mt-1">
                        {errors.id_num.message}
                      </div>
                    )}
                    <label className="form-label">Nombre</label>
                    <input className="form-control" {...register("name")} />
                    {errors.name && (
                      <div className="text-danger mt-1">
                        {errors.name.message}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Descripción</label>
                    <textarea
                      className="form-control"
                      rows={4}
                      {...register("description")}
                    />
                    {errors.description && (
                      <div className="text-danger mt-1">
                        {errors.description.message}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">💗</label>
                    <input
                      type="number"
                      step="0.5"
                      className="form-control"
                      {...register("hearts_recovered")}
                    />
                    {errors.hearts_recovered && (
                      <div className="text-danger mt-1">
                        {errors.hearts_recovered.message}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Cocina</label>
                    <input
                      className="form-control"
                      {...register("cooking_effect")}
                    />
                    {errors.cooking_effect && (
                      <div className="text-danger mt-1">
                        {errors.cooking_effect.message}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Lugares Comunes</label>
                    <textarea
                      className="form-control"
                      rows={4}
                      {...register("common_locations_text")}
                    />
                    {errors.common_locations_text && (
                      <div className="text-danger mt-1">
                        {errors.common_locations_text.message}{" "}
                      </div>
                    )}
                    <small className="form-text text-muted">
                      Escribe cada lugar en una linea.
                    </small>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Imagen (URL)</label>
                    <input className="form-control" {...register("image")} />
                    {errors.image && (
                      <div className="text-danger mt-1">
                        {errors.image.message}
                      </div>
                    )}
                  </div>
                  <div className="mb-3"></div>
                </form>