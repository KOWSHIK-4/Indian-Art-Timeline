import { useEffect, useState, useRef } from 'react';
import './ArtifactModal.css';

export default function ArtifactModal({ artifact, onClose, onNavigate, currentIndex, totalCount }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [imgZoomed, setImgZoomed] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
    setImgZoomed(false);
  }, [artifact.id]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    const modal = modalRef.current;
    if (modal) modal.focus();
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose, onNavigate]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container" ref={modalRef} tabIndex={-1}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="modal-content">
          <div className="modal-image-section">
            <div
              className={`modal-image-wrapper ${imgZoomed ? 'zoomed' : ''}`}
              onClick={() => setImgZoomed(!imgZoomed)}
              role="button"
              aria-label={imgZoomed ? 'Zoom out' : 'Zoom in'}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setImgZoomed(!imgZoomed); }}
            >
              {!imgError ? (
                <>
                  {!imgLoaded && <div className="modal-image-shimmer" />}
                  <img
                    src={artifact.image}
                    alt={artifact.imageAlt}
                    className={`modal-image ${imgLoaded ? 'loaded' : ''}`}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                  />
                </>
              ) : (
                <div className="modal-placeholder">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                  <span className="modal-placeholder-label">IMAGE UNAVAILABLE</span>
                  <span className="modal-placeholder-name">{artifact.name}</span>
                </div>
              )}
              <div className="image-zoom-hint">
                {imgZoomed ? 'Click to zoom out' : 'Click to zoom in'}
              </div>
            </div>
            <p className="modal-image-source">Source: {artifact.imageSource}</p>
          </div>

          <div className="modal-info-section">
            <div className="modal-header">
              <span className="modal-counter">
                {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
              </span>
              <h2 className="modal-title">{artifact.name}</h2>
              <p className="modal-period">{artifact.period}</p>
              <p className="modal-date">{artifact.date}</p>
            </div>

            <div className="modal-details-grid">
              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{artifact.location}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Material</span>
                <span className="detail-value">{artifact.material}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Medium</span>
                <span className="detail-value">{artifact.medium}</span>
              </div>
            </div>

            <div className="modal-description">
              <p>{artifact.description}</p>
            </div>

            <div className="modal-section">
              <h3>Historical Context</h3>
              <p>{artifact.historicalContext}</p>
            </div>

            <div className="modal-section">
              <h3>Artistic Significance</h3>
              <p>{artifact.artisticSignificance}</p>
            </div>

            <div className="modal-navigation">
              <button
                className="modal-nav-btn"
                onClick={() => onNavigate(-1)}
                disabled={currentIndex === 0}
                aria-label="Previous artifact"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Previous
              </button>
              <button
                className="modal-nav-btn"
                onClick={() => onNavigate(1)}
                disabled={currentIndex === totalCount - 1}
                aria-label="Next artifact"
              >
                Next
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
