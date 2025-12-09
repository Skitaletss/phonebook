import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import type { Contact } from '../types/Contact';

interface ContactFormProps {
  onSubmit: (contact: Omit<Contact, 'id'>) => void;
  editingContact: Contact | null;
  onCancelEdit: () => void;
}

export interface ContactFormHandle {
  clearForm: () => void;
  setFormData: (contact: Contact) => void;
}

const ContactForm = forwardRef<ContactFormHandle, ContactFormProps>(
  ({ onSubmit, editingContact, onCancelEdit }, ref) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
      if (editingContact) {
        setFirstName(editingContact.firstName);
        setLastName(editingContact.lastName);
        setEmail(editingContact.email);
        setPhone(editingContact.phone);
      }
    }, [editingContact]);

    useImperativeHandle(ref, () => ({
      clearForm: () => {
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
      },
      setFormData: (contact: Contact) => {
        setFirstName(contact.firstName);
        setLastName(contact.lastName);
        setEmail(contact.email);
        setPhone(contact.phone);
      },
    }));

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!firstName || !lastName || !email || !phone) {
        alert('Будь ласка, заповніть всі поля');
        return;
      }
      onSubmit({ firstName, lastName, email, phone });
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
    };

    const handleClear = () => {
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      onCancelEdit();
    };

    return (
      <div className="contact-form">
        <h2>{editingContact ? 'Редагування абонента' : 'Новий абонент'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ім'я</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Введіть ім'я"
            />
          </div>

          <div className="form-group">
            <label>Прізвище</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Введіть прізвище"
            />
          </div>

          <div className="form-group">
            <label>Електронний адрес</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
            />
          </div>

          <div className="form-group">
            <label>Телефон</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0501234567"
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              {editingContact ? 'Зберегти' : 'Додати'}
            </button>
            {editingContact && (
              <button type="button" onClick={onCancelEdit} className="btn-secondary">
                Відміна
              </button>
            )}
            <button type="button" onClick={handleClear} className="btn-secondary">
              Очистити
            </button>
          </div>
        </form>
      </div>
    );
  }
);

ContactForm.displayName = 'ContactForm';

export default ContactForm;
