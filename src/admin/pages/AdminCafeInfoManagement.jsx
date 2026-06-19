import { useState, useEffect } from 'react';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import ErrorBanner from '../../components/ErrorBanner';
import { useCafeInfo } from '../../hooks/useCafeInfo';
import { createCafeInfo, updateCafeInfo } from '../../api/cafeInfoApi';
import '../styles/admin.css';

const EMPTY_FORM = {
  name: 'Brew & Bloom',
  address: '',
  phone: '',
  email: '',
  story: '',
  mission: '',
  founders: '',
  weekdayHours: '7:00 AM – 8:00 PM',
  saturdayHours: '8:00 AM – 9:00 PM',
  sundayHours: '8:00 AM – 6:00 PM',
};

/**
 * Admin page for managing café information
 */
export default function AdminCafeInfoManagement() {
  const { data: cafeInfo, loading, error, refetch } = useCafeInfo();
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (cafeInfo) {
      setForm({
        name: cafeInfo.name || EMPTY_FORM.name,
        address: cafeInfo.address || '',
        phone: cafeInfo.phone || '',
        email: cafeInfo.email || '',
        story: cafeInfo.story || '',
        mission: cafeInfo.mission || '',
        founders: cafeInfo.founders || '',
        weekdayHours: cafeInfo.hours?.[0]?.time || EMPTY_FORM.weekdayHours,
        saturdayHours: cafeInfo.hours?.[1]?.time || EMPTY_FORM.saturdayHours,
        sundayHours: cafeInfo.hours?.[2]?.time || EMPTY_FORM.sundayHours,
      });
    }
  }, [cafeInfo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setActionError(null);
    setSuccess(null);

    const payload = {
      name: form.name,
      address: form.address,
      phone: form.phone,
      email: form.email,
      story: form.story,
      mission: form.mission,
      founders: form.founders,
      hours: [
        { days: 'Monday – Friday', time: form.weekdayHours },
        { days: 'Saturday', time: form.saturdayHours },
        { days: 'Sunday', time: form.sundayHours },
      ],
    };

    try {
      if (cafeInfo?.id) {
        await updateCafeInfo(cafeInfo.id, payload);
        setSuccess('Café info updated successfully.');
      } else {
        await createCafeInfo(payload);
        setSuccess('Café info created successfully.');
      }
      refetch();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page__header">
        <h1 className="admin-page__title">Café Info Management</h1>
        <p className="admin-page__subtitle">Manage address, hours, story, and mission</p>
      </header>

      <ErrorBanner message={error} onRetry={refetch} />
      {actionError && <ErrorBanner message={actionError} />}
      {success && <div className="admin-success" role="status">{success}</div>}

      <div className="admin-card">
        {loading ? (
          <LoadingSpinner message="Loading café info..." />
        ) : (
          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="admin-form__row">
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-name">Café Name</label>
                <input
                  id="cafe-name"
                  className="admin-form__input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-email">Email</label>
                <input
                  id="cafe-email"
                  type="email"
                  className="admin-form__input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-form__row">
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-address">Address</label>
                <input
                  id="cafe-address"
                  className="admin-form__input"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-phone">Phone</label>
                <input
                  id="cafe-phone"
                  className="admin-form__input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-form__group">
              <label className="admin-form__label" htmlFor="cafe-story">Story</label>
              <textarea
                id="cafe-story"
                className="admin-form__textarea"
                value={form.story}
                onChange={(e) => setForm({ ...form, story: e.target.value })}
                rows={4}
              />
            </div>

            <div className="admin-form__row">
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-mission">Mission</label>
                <textarea
                  id="cafe-mission"
                  className="admin-form__textarea"
                  value={form.mission}
                  onChange={(e) => setForm({ ...form, mission: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="cafe-founders">Founders</label>
                <input
                  id="cafe-founders"
                  className="admin-form__input"
                  value={form.founders}
                  onChange={(e) => setForm({ ...form, founders: e.target.value })}
                  placeholder="Elena & Marcus, Founders"
                />
              </div>
            </div>

            <h3 className="admin-card__title">Opening Hours</h3>
            <div className="admin-form__row">
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="weekday-hours">Monday – Friday</label>
                <input
                  id="weekday-hours"
                  className="admin-form__input"
                  value={form.weekdayHours}
                  onChange={(e) => setForm({ ...form, weekdayHours: e.target.value })}
                />
              </div>
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="saturday-hours">Saturday</label>
                <input
                  id="saturday-hours"
                  className="admin-form__input"
                  value={form.saturdayHours}
                  onChange={(e) => setForm({ ...form, saturdayHours: e.target.value })}
                />
              </div>
              <div className="admin-form__group">
                <label className="admin-form__label" htmlFor="sunday-hours">Sunday</label>
                <input
                  id="sunday-hours"
                  className="admin-form__input"
                  value={form.sundayHours}
                  onChange={(e) => setForm({ ...form, sundayHours: e.target.value })}
                />
              </div>
            </div>

            <div className="admin-form__actions">
              <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
                {saving ? 'Saving...' : cafeInfo?.id ? 'Update Café Info' : 'Create Café Info'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
