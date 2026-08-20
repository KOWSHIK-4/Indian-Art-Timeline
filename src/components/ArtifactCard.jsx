import { useState } from 'react';
import './ArtifactCard.css';

export default function ArtifactCard({ artifact, onClick, color }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="artifact-card"
      onClick={() => onClick(artifact)}
      style={{ '--accent': color }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(artifact); } }}
      aria-label={`View ${artifact.name}`}
    >
      <div className="artifact-card-image-wrapper">
        {!imgError ? (
          <>
            {!imgLoaded && <div className="artifact-card-shimmer" />}
            <img
              src={artifact.image}
              alt={artifact.imageAlt}
              className={`artifact-card-image ${imgLoaded ? 'loaded' : ''}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div className="artifact-card-placeholder">
            <svg className="placeholder-icon" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="placeholder-label">IMAGE UNAVAILABLE</span>
            <span className="placeholder-name">{artifact.name}</span>
          </div>
        )}
        <div className="artifact-card-overlay">
          <span className="view-details">VIEW</span>
        </div>
      </div>
      <div className="artifact-card-info">
        <h4 className="artifact-card-name">{artifact.name}</h4>
        <p className="artifact-card-period">{artifact.period}</p>
        <p className="artifact-card-date">{artifact.date}</p>
      </div>
    </div>
  );
}
