import { useState } from 'react';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import EmptyState from '../../shared/components/EmptyState';
import ErrorBanner from '../../components/ErrorBanner';
import { useMenu } from '../../hooks/useMenu';
import {
  createMenu,
  updateMenu,
  deleteMenu,
  updateBestStatus,
  buildMenuFormData,
} from '../../api/menuApi';
import { MENU_CATEGORY_OPTIONS } from '../../shared/utils/constants';
import { formatPrice, formatMenuCategory } from '../../shared/utils/helpers';
import '../styles/admin.css';

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category: 'coffee',
  best: false,
  image: null,
};

/**
 * Admin page for managing menu items
 */
export default function AdminMenuManagement() {
  const { data: items, loading, error, refetch } = useMenu('All');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [success, setSuccess] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setActionError(null);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      category: item.category,
      best: item.featured,
      image: null,
    });
    setActionError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setActionError(null);
    setSuccess(null);

    try {
      const formData = buildMenuFormData({
        name: form.name,
        description: form.description,
        price: form.price,
        category: form.category,
        best: form.best,
        image: form.image,
      });

      if (editingId) {
        await updateMenu(editingId, formData);
        setSuccess('Menu item updated successfully.');
      } else {
        if (!form.image) {
          throw new Error('Image is required when creating a menu item.');
        }
        await createMenu(formData);
        setSuccess('Menu item created successfully.');
      }

      resetForm();
      refetch();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    setActionError(null);
    try {
      await deleteMenu(id);
      setSuccess('Menu item deleted.');
      if (editingId === id) resetForm();
      refetch();
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleToggleBest = async (id) => {
    const item = items.find((i) => i.id === id);
    if (!item) {
      setActionError('Menu item not found.');
      return;
    }

    const newBest = !item.featured;
    setActionError(null);

    try {
      await updateBestStatus(id, newBest);
      setSuccess(
        newBest ? 'Marked as best seller.' : 'Removed from best sellers.',
      );
      refetch();
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__header">
        <h1 className="admin-page__title">Menu Management</h1>
        <p className="admin-page__subtitle">Create, update, and delete menu items</p>
      </header>

      <ErrorBanner message={error} onRetry={refetch} />
      {actionError && <ErrorBanner message={actionError} />}
      {success && <div className="admin-success" role="status">{success}</div>}

      <div className="admin-card">
        <h2 className="admin-card__title">
          {editingId ? 'Edit Menu Item' : 'Add Menu Item'}
        </h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form__row">
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="menu-name">Name *</label>
              <input
                id="menu-name"
                className="admin-form__input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="menu-price">Price *</label>
              <input
                id="menu-price"
                type="number"
                step="0.01"
                min="0"
                className="admin-form__input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="admin-form__group">
            <label className="admin-form__label" htmlFor="menu-description">Description *</label>
            <textarea
              id="menu-description"
              className="admin-form__textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="admin-form__row">
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="menu-category">Category *</label>
              <select
                id="menu-category"
                className="admin-form__select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {MENU_CATEGORY_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="menu-image">
                Image {editingId ? '(leave empty to keep current)' : '*'}
              </label>
              <input
                id="menu-image"
                type="file"
                accept="image/*"
                className="admin-form__input"
                onChange={(e) => setForm({ ...form, image: e.target.files[0] || null })}
                required={!editingId}
              />
            </div>
          </div>

          <label className="admin-form__checkbox">
            <input
              type="checkbox"
              checked={form.best}
              onChange={(e) => setForm({ ...form, best: e.target.checked })}
            />
            Mark as best seller
          </label>

          <div className="admin-form__actions">
            <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Update Item' : 'Create Item'}
            </button>
            {editingId && (
              <button type="button" className="admin-btn admin-btn--secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">All Menu Items ({items.length})</h2>
        {loading ? (
          <LoadingSpinner message="Loading menu..." />
        ) : items.length === 0 ? (
          <EmptyState title="No menu items" message="Create your first menu item above." />
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Best</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.image && (
                        <img src={item.image} alt={item.name} className="admin-table__thumb" />
                      )}
                    </td>
                    <td>{item.name}</td>
                    <td>{formatMenuCategory(item.category)}</td>
                    <td>{formatPrice(item.price)}</td>
                    <td>
                      {item.featured ? (
                        <span className="admin-badge admin-badge--best">Best</span>
                      ) : (
                        <span className="admin-badge">—</span>
                      )}
                    </td>
                    <td>
                      <div className="admin-table__actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary admin-btn--sm"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary admin-btn--sm"
                          onClick={() => handleToggleBest(item.id)}
                        >
                          Toggle Best
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger admin-btn--sm"
                          onClick={() => handleDelete(item.id)}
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
    </div>
  );
}
