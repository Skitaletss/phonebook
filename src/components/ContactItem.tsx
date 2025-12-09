import React from 'react';
import type { Contact } from '../types/Contact';

interface ContactItemProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

const ContactItem: React.FC<ContactItemProps> = ({ contact, onEdit, onDelete }) => {
  return (
    <div className="contact-item">
      <div className="contact-info">
        <h3>{contact.firstName} {contact.lastName}</h3>
        <p>Email: {contact.email}</p>
        <p>Телефон: {contact.phone}</p>
      </div>
      <div className="contact-actions">
        <button onClick={() => onEdit(contact)} className="btn-edit">
          Редагувати
        </button>
        <button onClick={() => onDelete(contact.id)} className="btn-delete">
          Видалити
        </button>
      </div>
    </div>
  );
};

export default ContactItem;
