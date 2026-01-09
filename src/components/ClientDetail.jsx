function ClientDetail({ client, onEdit }) {
  if (!client) {
    return (
      <div className="card">
        <div className="card-body">
          <p className="text-muted mb-0">
            Seleccioná un cliente para ver el detalle.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="card-title mb-0">Detalle del cliente</h5>
          <button className="btn btn-sm btn-outline-primary" onClick={onEdit}>
            Editar
          </button>
        </div>

        <p>
          <strong>Nombre:</strong> {client.nombre} {client.apellido}
        </p>

        <p>
          <strong>Teléfono:</strong> {client.telefonoCelular}
        </p>

        <p>
          <strong>Email:</strong> {client.email}
        </p>

        {client.cuit && (
          <p>
            <strong>CUIT:</strong> {client.cuit}
          </p>
        )}

        {client.razonSocial && (
          <p>
            <strong>Razón Social:</strong> {client.razonSocial}
          </p>
        )}
      </div>
    </div>
  );
}

export default ClientDetail;
