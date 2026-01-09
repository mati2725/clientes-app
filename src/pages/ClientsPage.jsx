import { useEffect, useState } from "react";
import {
  getClients,
  deleteClient,
  createClient,
  updateClient,
} from "../api/clientsApi";

import ClientSearch from "../components/ClientSearch";
import ClientList from "../components/ClientList";
import ClientDetail from "../components/ClientDetail";
import ClientForm from "../components/ClientForm";

function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchText, setSearchText] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // =========================
  // Carga inicial
  // =========================
  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    try {
      setLoading(true);
      setError(null);
      const data = await getClients();
      setClients(data);
    } catch (err) {
      setError(err.message || "Error al cargar clientes");
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // Handlers
  // =========================
  function handleSelectClient(client) {
    setSelectedClient(client);
    setIsEditing(false);
    setIsCreating(false);
  }

  async function handleDeleteClient(id) {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar este cliente?"
    );
    if (!confirmDelete) return;

    try {
      setLoading(true);
      await deleteClient(id);
      setClients(clients.filter((c) => c.id !== id));

      if (selectedClient?.id === id) {
        setSelectedClient(null);
      }
    } catch (err) {
      setError(err.message || "Error al eliminar cliente");
    } finally {
      setLoading(false);
    }
  }

  function handleCreate() {
    setSelectedClient(null);
    setIsCreating(true);
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
    setIsCreating(false);
  }

  async function handleSaveClient(clientData) {
    try {
      setLoading(true);
      setError(null);

      if (isCreating) {
        const newClient = await createClient(clientData);
        setClients([...clients, newClient]);
        setSelectedClient(newClient);
      } else {
        const updatedClient = await updateClient(clientData);
        setClients(
          clients.map((c) =>
            c.id === updatedClient.id ? updatedClient : c
          )
        );
        setSelectedClient(updatedClient);
      }

      setIsEditing(false);
      setIsCreating(false);
    } catch (err) {
      setError(err.message || "Error al guardar cliente");
    } finally {
      setLoading(false);
    }
  }

  function handleCancelForm() {
    setIsEditing(false);
    setIsCreating(false);
  }

  // =========================
  // Filtro de búsqueda
  // =========================
  const filteredClients = clients.filter((c) =>
    `${c.nombre} ${c.apellido}`
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  // =========================
  // Render
  // =========================
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Clientes</h2>
        <button className="btn btn-primary" onClick={handleCreate}>
          Nuevo cliente
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <ClientSearch value={searchText} onChange={setSearchText} />

      {loading && <p className="mt-3">Cargando...</p>}

      <div className="row mt-3">
        <div className="col-md-6">
          <ClientList
            clients={filteredClients}
            selectedClientId={selectedClient?.id}
            onSelect={handleSelectClient}
            onDelete={handleDeleteClient}
          />
        </div>

        <div className="col-md-6">
          {(isCreating || isEditing) && (
            <ClientForm
              initialData={isEditing ? selectedClient : null}
              onSave={handleSaveClient}
              onCancel={handleCancelForm}
            />
          )}

          {!isCreating && !isEditing && (
            <ClientDetail
              client={selectedClient}
              onEdit={handleEdit}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ClientsPage;
