import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { getContacts } from "../store";

const API_BASE = "https://playground.4geeks.com/contact/apis/fake";
const AGENDA = "yahya"; // tu agenda

export const Single = () => {
  const { store, dispatch } = useGlobalReducer();
  const { theId } = useParams(); // id del contacto si estamos editando
  const navigate = useNavigate();

  // Buscar el contacto si estamos editando
  const singleContact = store.contacts.find(
    (contact) => contact.id === parseInt(theId)
  );

  // Estado local del formulario
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Llenar formulario si es edición
  useEffect(() => {
    if (singleContact) {
      setFullName(singleContact.full_name);
      setEmail(singleContact.email);
      setPhone(singleContact.phone);
      setAddress(singleContact.address);
    }
  }, [singleContact]);

  // Función de submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      full_name: fullName,
      email,
      phone,
      address,
      agenda_slug: AGENDA,
    };

    const url = singleContact
      ? `${API_BASE}/contact/${singleContact.id}` // PUT
      : `${API_BASE}/contact/`; // POST

    const method = singleContact ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        alert("Error al guardar el contacto");
        return;
      }

      // Actualizar lista de contactos
      await getContacts(dispatch);

      // Volver al Home
      navigate("/");
    } catch (error) {
      console.error("Error al conectar con la API:", error);
      alert("Ocurrió un error de red.");
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        {singleContact ? "Editar Contacto" : "Nuevo Contacto"}
      </h1>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          type="email"
          className="form-control"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="tel"
          className="form-control"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary mt-2">
          {singleContact ? "Guardar Cambios" : "Crear Contacto"}
        </button>
      </form>

      <Link to="/" className="btn btn-link mt-3">
        Volver al Home
      </Link>
    </div>
  );
};

export default Single;
