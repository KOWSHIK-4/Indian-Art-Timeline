import './Navigation.css';

export default function Navigation({ currentIndex, totalCount, onNavigate, sections, artifacts }) {
  const progress = totalCount > 0 ? ((currentIndex + 1) / totalCount) * 100 : 0;

  const currentArtifact = artifacts[currentIndex];
  const currentSection = currentArtifact
    ? sections.find((s) => s.id === currentArtifact.section)
    : null;

  return (
    <div className="navigation-bar">
      <div className="nav-inner">
        <div className="nav-left">
          <span className="nav-counter">
            {String(currentIndex + 1).padStart(2, '0')}
            <span className="nav-counter-sep"> / </span>
            {String(totalCount).padStart(2, '0')}
          </span>
          {currentSection && (
            <span
              className="nav-period-badge"
              style={{ backgroundColor: currentSection.color }}
            >
              {currentSection.label}
            </span>
          )}
        </div>

        <div className="nav-center">
          <div className="nav-progress">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <div className="nav-right">
          <button
            className="nav-btn"
            onClick={() => onNavigate(-1)}
            disabled={currentIndex === 0}
            aria-label="Previous artifact"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="nav-btn"
            onClick={() => onNavigate(1)}
            disabled={currentIndex === totalCount - 1}
            aria-label="Next artifact"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
