import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { addContact, updateContact } from "../store";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { contactId } = useParams(); // Para edición
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });


  // Si contactId existe, cargar datos para editar
  useEffect(() => {
    if (contactId) {
      const existing = store.contacts.find(
        (c) => c.id === parseInt(contactId)
      );
      if (existing) setContact(existing);
    }
  }, [contactId, store.contacts]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (contactId) {
      await updateContact(dispatch, contact);
      setContact("");
    } else {
      await addContact(dispatch, contact);
      setContact("");
    }
    navigate("/"); // Volver al Home
  };

  return (
    <div className="container mt-5">
      <h1>{contactId ? "Editar Contacto" : "Agregar Contacto"}</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={contact.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={contact.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="text"
            className="form-control"
            name="phone"
            value={contact.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            name="address"
            value={contact.address}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-success">
          {contactId ? "Actualizar" : "Agregar"}
        </button>
      </form>
    </div>
  );
};
