function ClientList({
  clients,
  selectedClientId,
  onSelect,
  onDelete,
}) {
  if (!clients || clients.length === 0) {
    return <p>No hay clientes para mostrar.</p>;
  }

  return (
    <table className="table table-hover">
      <thead className="table-light">
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th style={{ width: "80px" }}></th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr
            key={client.id}
            onClick={() => onSelect(client)}
            style={{
              cursor: "pointer",
              backgroundColor:
                client.id === selectedClientId ? "#f1f3f5" : "transparent",
            }}
          >
            <td>
              {client.nombre} {client.apellido}
            </td>
            <td>{client.email}</td>
            <td>
              <button
                className="btn btn-sm btn-danger"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(client.id);
                }}
              >
                X
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ClientList;
