const API_URL = "https://localhost:7047/api/clientes"; 

export async function getClients() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Error al obtener clientes");
  }
  return response.json();
}

export async function deleteClient(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Error al borrar cliente");
  }
}

export async function updateClient(client) {
  const payload = {
    nombre: client.nombre,
    apellido: client.apellido,
    telefonoCelular: client.telefonoCelular,
    email: client.email,
  };

  const response = await fetch(`${API_URL}/${client.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar cliente");
  }

  return response.json();
}


export async function createClient(client) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    throw new Error("Error al crear cliente");
  }

  return response.json();
}
