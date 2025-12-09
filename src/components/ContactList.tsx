import React from 'react';
import type { Contact } from '../types/Contact';
import ContactItem from './ContactItem';

interface ContactListProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, onEdit, onDelete }) => {
  return (
    <div className="contact-list">
      <h2>Список абонентів ({contacts.length})</h2>
      {contacts.length === 0 ? (
        <p className="empty-message">Список абонентів порожній</p>
      ) : (
        <div className="contacts">
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactList;
