import { useState } from 'react';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import EmptyState from '../../shared/components/EmptyState';
import ErrorBanner from '../../components/ErrorBanner';
import { useGallery } from '../../hooks/useGallery';
import {
  createGalleryItem,
  deleteGalleryItem,
  buildGalleryFormData,
} from '../../api/galleryApi';
import { GALLERY_CATEGORY_OPTIONS } from '../../shared/utils/constants';
import { formatGalleryCategory } from '../../shared/utils/helpers';
import '../styles/admin.css';

const EMPTY_FORM = { title: '', category: 'coffee', image: null };

/**
 * Admin page for managing gallery images (title, category, image)
 */
export default function AdminGalleryManagement() {
  const { data: images, loading, error, refetch } = useGallery();
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setActionError('Title is required.');
      return;
    }
    if (!form.image) {
      setActionError('Please select an image to upload.');
      return;
    }

    setSaving(true);
    setActionError(null);
    setSuccess(null);

    try {
      const formData = buildGalleryFormData(form);
      await createGalleryItem(formData);
      setSuccess('Image uploaded successfully.');
      setForm(EMPTY_FORM);
      refetch();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this gallery image?')) return;
    setActionError(null);
    try {
      await deleteGalleryItem(id);
      setSuccess('Image deleted.');
      refetch();
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__header">
        <h1 className="admin-page__title">Gallery Management</h1>
        <p className="admin-page__subtitle">Upload and manage café photos</p>
      </header>

      <ErrorBanner message={error} onRetry={refetch} />
      {actionError && <ErrorBanner message={actionError} />}
      {success && <div className="admin-success" role="status">{success}</div>}

      <div className="admin-card">
        <h2 className="admin-card__title">Upload Image</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form__row">
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="gallery-title">Title *</label>
              <input
                id="gallery-title"
                className="admin-form__input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Morning pour-over"
                required
              />
            </div>
            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="gallery-category">Category *</label>
              <select
                id="gallery-category"
                className="admin-form__select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              >
                {GALLERY_CATEGORY_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label" htmlFor="gallery-image">Image *</label>
            <input
              id="gallery-image"
              type="file"
              accept="image/*"
              className="admin-form__input"
              onChange={(e) => setForm({ ...form, image: e.target.files[0] || null })}
              required
            />
          </div>
          <div className="admin-form__actions">
            <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
              {saving ? 'Uploading...' : 'Upload Image'}
            </button>
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2 className="admin-card__title">Gallery Images ({images.length})</h2>
        {loading ? (
          <LoadingSpinner message="Loading gallery..." />
        ) : images.length === 0 ? (
          <EmptyState title="No images" message="Upload your first gallery image above." />
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {images.map((img) => (
                  <tr key={img.id}>
                    <td>
                      <img src={img.image} alt={img.title} className="admin-table__thumb" />
                    </td>
                    <td>{img.title || '—'}</td>
                    <td>
                      {img.category ? (
                        <span className="admin-badge">{formatGalleryCategory(img.category)}</span>
                      ) : '—'}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger admin-btn--sm"
                        onClick={() => handleDelete(img.id)}
                      >
                        Delete
                      </button>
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
