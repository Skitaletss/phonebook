import { useState, useRef, useEffect } from 'react';
import type { Contact } from './types/Contact';
import ContactForm, { type ContactFormHandle } from './components/ContactForm';
import ContactList from './components/ContactList';
import SearchBar from './components/SearchBar';
import Toast, { type ToastType } from './components/Toast';
import './App.css';

const STORAGE_KEY = 'phonebook-contacts';

interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const contactFormRef = useRef<ContactFormHandle>(null);

  const showToast = (message: string, type: ToastType = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  useEffect(() => {}, []);

  const loadFromLocalStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setContacts(parsed);
        showToast(`Завантажено ${parsed.length} абонентів з localStorage`, 'success');
      } catch (error) {
        console.error('Помилка завантаження з localStorage:', error);
        showToast('Помилка завантаження даних з localStorage', 'error');
      }
    } else {
      showToast('В localStorage немає збережених даних', 'info');
    }
  };

  const saveToLocalStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
      showToast(`Збережено ${contacts.length} абонентів в localStorage`, 'success');
    } catch (error) {
      console.error('Помилка збереження в localStorage:', error);
      showToast('Помилка збереження даних', 'error');
    }
  };

  const handleAddContact = (contactData: Omit<Contact, 'id'>) => {
    if (editingContact) {
      const updatedContacts = contacts.map((contact) =>
        contact.id === editingContact.id
          ? { ...contactData, id: editingContact.id }
          : contact
      );
      setContacts(updatedContacts);
      setEditingContact(null);
      showToast(`Абонента ${contactData.firstName} ${contactData.lastName} відредаговано`, 'success');
    } else {
      const newContact: Contact = {
        ...contactData,
        id: Date.now().toString(),
      };
      setContacts([...contacts, newContact]);
      showToast(`Абонента ${contactData.firstName} ${contactData.lastName} додано`, 'success');
    }
    contactFormRef.current?.clearForm();
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    contactFormRef.current?.setFormData(contact);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteContact = (id: string) => {
    const contactToDelete = contacts.find(c => c.id === id);
    if (window.confirm('Ви впевнені, що хочете видалити цього абонента?')) {
      setContacts(contacts.filter((contact) => contact.id !== id));
      if (editingContact && editingContact.id === id) {
        setEditingContact(null);
        contactFormRef.current?.clearForm();
      }
      if (contactToDelete) {
        showToast(`Абонента ${contactToDelete.firstName} ${contactToDelete.lastName} видалено`, 'success');
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
    contactFormRef.current?.clearForm();
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Телефонна книга</h1>
      </header>

      <div className="toolbar">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <div className="storage-buttons">
          <button onClick={saveToLocalStorage} className="btn-storage">
            Зберегти в localStorage
          </button>
          <button onClick={loadFromLocalStorage} className="btn-storage">
            Завантажити з localStorage
          </button>
        </div>
      </div>

      <div className="app-content">
        <ContactForm
          ref={contactFormRef}
          onSubmit={handleAddContact}
          editingContact={editingContact}
          onCancelEdit={handleCancelEdit}
        />
        <ContactList
          contacts={filteredContacts}
          onEdit={handleEditContact}
          onDelete={handleDeleteContact}
        />
      </div>

      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
