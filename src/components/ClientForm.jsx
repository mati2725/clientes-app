import { useEffect, useState } from "react";

function ClientForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefonoCelular: "",
    email: "",
    cuit: "",
    razonSocial: "",
  });

  const [errors, setErrors] = useState({});

  // =========================
  // Cargar datos si es edición
  // =========================
  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre || "",
        apellido: initialData.apellido || "",
        telefonoCelular: initialData.telefonoCelular || "",
        email: initialData.email || "",
        cuit: initialData.cuit || "",
        razonSocial: initialData.razonSocial || "",
        id: initialData.id,
      });
    }
  }, [initialData]);

  // =========================
  // Handlers
  // =========================
  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleTelefonoChange(e) {
    const value = e.target.value.replace(/[^0-9-]/g, "");
    setForm({ ...form, telefonoCelular: value });
  }

  function handleCuitChange(e) {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 11);
    setForm({ ...form, cuit: value });
  }

  // =========================
  // Validaciones
  // =========================
  function validate() {
    const newErrors = {};

    if (!form.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio";
    }

    if (!form.apellido.trim()) {
      newErrors.apellido = "El apellido es obligatorio";
    }

    if (!form.telefonoCelular.trim()) {
      newErrors.telefonoCelular = "El teléfono es obligatorio";
    }

    if (!form.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!form.email.includes("@")) {
      newErrors.email = "El email no es válido";
    }

    // Campos extra solo si se está creando
    if (!initialData) {
      if (!form.cuit || form.cuit.length !== 11) {
        newErrors.cuit = "El CUIT debe tener 11 dígitos";
      }

      if (!form.razonSocial.trim()) {
        newErrors.razonSocial = "La razón social es obligatoria";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // =========================
  // Submit
  // =========================
  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    onSave(form);
  }

  // =========================
  // Render
  // =========================
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title mb-3">
          {initialData ? "Editar cliente" : "Nuevo cliente"}
        </h5>

        <form onSubmit={handleSubmit}>
          {/* Nombre */}
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              value={form.nombre}
              onChange={handleChange}
            />
            {errors.nombre && (
              <div className="text-danger">{errors.nombre}</div>
            )}
          </div>

          {/* Apellido */}
          <div className="mb-3">
            <label className="form-label">Apellido</label>
            <input
              type="text"
              name="apellido"
              className="form-control"
              value={form.apellido}
              onChange={handleChange}
            />
            {errors.apellido && (
              <div className="text-danger">{errors.apellido}</div>
            )}
          </div>

          {/* Teléfono */}
          <div className="mb-3">
            <label className="form-label">Teléfono</label>
            <input
              type="text"
              name="telefonoCelular"
              className="form-control"
              placeholder="11-1234-5678"
              value={form.telefonoCelular}
              onChange={handleTelefonoChange}
            />
            {errors.telefonoCelular && (
              <div className="text-danger">{errors.telefonoCelular}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="text-danger">{errors.email}</div>
            )}
          </div>

          {/* Campos solo para alta */}
          {!initialData && (
            <>
              <div className="mb-3">
                <label className="form-label">CUIT</label>
                <input
                  type="text"
                  name="cuit"
                  className="form-control"
                  value={form.cuit}
                  onChange={handleCuitChange}
                />
                {errors.cuit && (
                  <div className="text-danger">{errors.cuit}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Razón Social</label>
                <input
                  type="text"
                  name="razonSocial"
                  className="form-control"
                  value={form.razonSocial}
                  onChange={handleChange}
                />
                {errors.razonSocial && (
                  <div className="text-danger">
                    {errors.razonSocial}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Botones */}
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ClientForm;
