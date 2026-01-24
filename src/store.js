const API_BASE = "https://playground.4geeks.com/contact/agendas";
const AGENDA = "yahya";

export const initialStore = () => ({
  contacts: [],
  message: null
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
      return {
        ...store,
        contacts: action.payload
      };

    case "add_contact":
      return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };

    case "update_contact":
      return {
        ...store,
        contacts: store.contacts.map(c =>
          c.id === action.payload.id ? action.payload : c
        )
      };

    case "delete_contact":
      return {
        ...store,
        contacts: store.contacts.filter(c => c.id !== action.payload)
      };

    default:
      return store;
  }
}

// GET una agenda completa de contactos
export const getContacts = async (dispatch) => {
  try {
    const response = await fetch(`${API_BASE}/${AGENDA}`);
    if (!response.ok) {
      console.error("Error al obtener contactos:", response.status);
      return;
    }
    const data = await response.json();
    dispatch({ type: "set_contacts", payload: data.contacts });
  } catch (error) {
    console.error("Error de red al obtener contactos:", error);
  }
};

// POST para crear un contacto
export const addContact = async (dispatch, contact) => {
  try {
    const response = await fetch(`${API_BASE}/${AGENDA}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
    if (!response.ok) {
      console.error("Error al crear contacto:", response.status);
      return;
    }
    const newContact = await response.json();
    dispatch({ type: "add_contact", payload: newContact });
  } catch (error) {
    console.error("Error de red al crear contacto:", error);
  }
};

// PUT para actualizar un contacto
export const updateContact = async (dispatch, contact) => {
  try {
    const response = await fetch(`${API_BASE}/${AGENDA}/contacts/${contact.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
    if (!response.ok) {
      console.error("Error al actualizar contacto:", response.status);
      return;
    }
    const updatedContact = await response.json();
    dispatch({ type: "update_contact", payload: updatedContact });
  } catch (error) {
    console.error("Error de red al actualizar contacto:", error);
  }
};

// DELETE contacto
export const deleteContact = async (dispatch, id) => {
  try {
    const response = await fetch(`${API_BASE}/${AGENDA}/contacts/${id}`, {
      method: "DELETE"
    });
    if (!response.ok) {
      console.error("Error al eliminar contacto:", response.status);
      return;
    }
    dispatch({ type: "delete_contact", payload: id });
  } catch (error) {
    console.error("Error de red al eliminar contacto:", error);
  }
};
