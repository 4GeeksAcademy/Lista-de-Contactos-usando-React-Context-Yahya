import useGlobalReducer from "../hooks/useGlobalReducer";
import { useEffect, useState } from "react";
import { getContacts, deleteContact } from "../store";
import { Link } from "react-router-dom";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();
  const [loading, setLoading] = useState(true);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      await getContacts(dispatch);
      setLoading(false);
    };
    fetchContacts();
  }, [dispatch]);

  // Función para abrir el modal
  const handleDeleteClick = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  // Función para confirmar eliminación
  const confirmDelete = async () => {
    if (selectedContact) {
      await deleteContact(dispatch, selectedContact.id);
      setSelectedContact(null);
      setShowModal(false);
    }
  };

  // Cancelar eliminación
  const cancelDelete = () => {
    setSelectedContact(null);
    setShowModal(false);
  };

  return (
    <div className="container mt-5">
      <h1>Contactos</h1>
      <div className="mb-3">
        <Link to="/add-contact" className="btn btn-success">
          + Agregar Contacto
        </Link>
      </div>

      {loading ? (
        <p>Cargando contactos...</p>
      ) : store.contacts.length > 0 ? (
        store.contacts.map((contact) => (
          <div key={contact.id} className="card mb-2">
            <div className="card-body d-flex align-items-center justify-content-between">

              {/* BLOQUE IZQUIERDO: imagen + datos */}
              <div className="d-flex align-items-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                  alt="avatar"
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    marginRight: "50px",
                    marginLeft: "50px"  
                  }}
                />

                <div>
                  <h5>{contact.name}</h5>
                  <p><strong>Email:</strong> {contact.email}</p>
                  <p><strong>Teléfono:</strong> {contact.phone}</p>
                  <p><strong>Dirección:</strong> {contact.address}</p>
                </div>
              </div>

              {/* BOTONES */}
              <div className="d-flex flex-column">
                <Link
                  to={`/edit/${contact.id}`}
                  className="btn btn-primary mb-1"
                >
                  Editar
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDeleteClick(contact)}
                >
                  Eliminar
                </button>
              </div>

            </div>
          </div>
        ))
      ) : (
        <p>No hay contactos en la agenda.</p>
      )}

      {/* Modal de confirmación */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar eliminación</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={cancelDelete}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  ¿Estás seguro de que quieres eliminar{" "}
                  <strong>{selectedContact?.name}</strong>?
                </p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={cancelDelete}>
                  Cancelar
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
