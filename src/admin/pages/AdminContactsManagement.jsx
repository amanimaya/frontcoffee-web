import { useState } from 'react';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import EmptyState from '../../shared/components/EmptyState';
import ErrorBanner from '../../components/ErrorBanner';
import { useContacts } from '../../hooks/useContacts';
import { deleteContact } from '../../api/contactApi';
import '../styles/admin.css';

/**
 * Admin page for viewing and managing contact messages
 */
export default function AdminContactsManagement() {
  const { data: contacts, loading, error, refetch } = useContacts();
  const [selected, setSelected] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message?')) return;
    setActionError(null);
    try {
      await deleteContact(id);
      setSuccess('Message deleted.');
      if (selected?.id === id) setSelected(null);
      refetch();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="admin-page">
      <header className="admin-page__header">
        <h1 className="admin-page__title">Contact Messages</h1>
        <p className="admin-page__subtitle">View and manage customer inquiries</p>
      </header>

      <ErrorBanner message={error} onRetry={refetch} />
      {actionError && <ErrorBanner message={actionError} />}
      {success && <div className="admin-success" role="status">{success}</div>}

      <div className="admin-card">
        <h2 className="admin-card__title">All Messages ({contacts.length})</h2>
        {loading ? (
          <LoadingSpinner message="Loading messages..." />
        ) : contacts.length === 0 ? (
          <EmptyState title="No messages" message="Contact form submissions will appear here." />
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.subject}</td>
                    <td>{formatDate(contact.createdAt)}</td>
                    <td>
                      <div className="admin-table__actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary admin-btn--sm"
                          onClick={() => setSelected(contact)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger admin-btn--sm"
                          onClick={() => handleDelete(contact.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="admin-card">
          <h2 className="admin-card__title">Message Details</h2>
          <p><strong>From:</strong> {selected.name} ({selected.email})</p>
          <p><strong>Subject:</strong> {selected.subject}</p>
          <p><strong>Date:</strong> {formatDate(selected.createdAt)}</p>
          <p style={{ marginTop: '1rem', lineHeight: 1.7 }}>{selected.message}</p>
          <div className="admin-form__actions" style={{ marginTop: '1rem' }}>
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
