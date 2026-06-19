import ErrorBanner from '../../../../components/ErrorBanner';
import { useCafeInfo } from '../../../../hooks/useCafeInfo';
import { CONTACT_INFO } from '../../../../shared/utils/constants';
import './MapSection.css';

/**
 * Map placeholder using café address from API
 */
export default function MapSection() {
  const { data: cafeInfo, error, refetch } = useCafeInfo();
  const address = cafeInfo?.address || CONTACT_INFO.address;

  return (
    <section className="map-section" aria-label="Location map">
      <ErrorBanner message={error} onRetry={refetch} />
      <div className="map-section__placeholder">
        <div className="map-section__content">
          <span className="map-section__pin" aria-hidden="true">📍</span>
          <h3 className="map-section__title">Find Us Here</h3>
          <p className="map-section__address">{address}</p>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
            className="map-section__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps →
          </a>
        </div>
        <div className="map-section__grid" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="map-section__cell" />
          ))}
        </div>
      </div>
    </section>
  );
}
