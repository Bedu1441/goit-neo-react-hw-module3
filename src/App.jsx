import { useEffect, useMemo, useState } from "react";
import { nanoid } from "nanoid";

import ContactForm from "./components/ContactForm/ContactForm.jsx";
import SearchBox from "./components/SearchBox/SearchBox.jsx";
import ContactList from "./components/ContactList/ContactList.jsx";

import css from "./App.module.css";

const LS_KEY = "contacts";

const initialContacts = [
  { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
  { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
  { id: "id-3", name: "Eden Clements", number: "645-17-79" },
  { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
];

export default function App() {
  // 1) Під час першого рендера читаємо localStorage (якщо є) — інакше беремо initialContacts
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (!saved) return initialContacts;

    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : initialContacts;
    } catch {
      return initialContacts;
    }
  });

  const [filter, setFilter] = useState("");

  // 2) При будь-якій зміні контактів — зберігаємо в localStorage
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(contacts));
  }, [contacts]);

  const visibleContacts = useMemo(() => {
    const normalized = filter.trim().toLowerCase();
    if (!normalized) return contacts;

    return contacts.filter((c) => c.name.toLowerCase().includes(normalized));
  }, [contacts, filter]);

  const addContact = ({ name, number }) => {
    const newContact = {
      id: nanoid(),
      name,
      number,
    };

    setContacts((prev) => [newContact, ...prev]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className={css.container}>
      <h1 className={css.title}>Phonebook</h1>

      <ContactForm onAdd={addContact} />
      <SearchBox value={filter} onChange={setFilter} />
      <ContactList items={visibleContacts} onDelete={deleteContact} />
    </div>
  );
}
