import LoadingSpinner from '../../../../shared/components/LoadingSpinner';
import ErrorBanner from '../../../../components/ErrorBanner';
import { useCafeInfo } from '../../../../hooks/useCafeInfo';
import { CONTACT_INFO } from '../../../../shared/utils/constants';
import './ContactInfo.css';

/**
 * Contact information from café info API with static fallback
 */
export default function ContactInfo() {
  const { data: cafeInfo, loading, error, refetch } = useCafeInfo();

  const address = cafeInfo?.address || CONTACT_INFO.address;
  const phone = cafeInfo?.phone || CONTACT_INFO.phone;
  const email = cafeInfo?.email || CONTACT_INFO.email;
  const hours = cafeInfo?.hours || CONTACT_INFO.hours;

  if (loading) {
    return <LoadingSpinner message="Loading contact info..." />;
  }

  return (
    <div className="contact-info">
      <ErrorBanner message={error} onRetry={refetch} />
      <h2 className="contact-info__title">Visit Us</h2>

      <div className="contact-info__item">
        <span className="contact-info__icon" aria-hidden="true">📍</span>
        <div>
          <h3 className="contact-info__label">Address</h3>
          <address className="contact-info__value">{address}</address>
        </div>
      </div>

      <div className="contact-info__item">
        <span className="contact-info__icon" aria-hidden="true">📞</span>
        <div>
          <h3 className="contact-info__label">Phone</h3>
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="contact-info__value">
            {phone}
          </a>
        </div>
      </div>

      <div className="contact-info__item">
        <span className="contact-info__icon" aria-hidden="true">✉️</span>
        <div>
          <h3 className="contact-info__label">Email</h3>
          <a href={`mailto:${email}`} className="contact-info__value">
            {email}
          </a>
        </div>
      </div>

      <div className="contact-info__item">
        <span className="contact-info__icon" aria-hidden="true">🕐</span>
        <div>
          <h3 className="contact-info__label">Opening Hours</h3>
          <ul className="contact-info__hours">
            {hours.map(({ days, time }) => (
              <li key={days}>
                <span className="contact-info__days">{days}</span>
                <span className="contact-info__time">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
