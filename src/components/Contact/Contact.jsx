import css from "./Contact.module.css";

export default function Contact({ contact, onDelete }) {
  return (
    <div className={css.card}>
      <div className={css.info}>
        <p className={css.name}>{contact.name}</p>
        <p className={css.number}>{contact.number}</p>
      </div>

      <button
        className={css.btn}
        type="button"
        onClick={() => onDelete(contact.id)}
      >
        Delete
      </button>
    </div>
  );
}
