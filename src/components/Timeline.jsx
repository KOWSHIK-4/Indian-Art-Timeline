import { useEffect, useState, useCallback, useRef } from 'react';
import ArtifactCard from './ArtifactCard';
import './Timeline.css';

export default function Timeline({ artifacts, sections, onArtifactClick, selectedSection }) {
  const [isHorizontal, setIsHorizontal] = useState(true);
  const [visibleItems, setVisibleItems] = useState(new Set());
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const checkLayout = () => setIsHorizontal(window.innerWidth > 768);
    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, entry.target.dataset.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px 0px' }
    );
    const items = document.querySelectorAll('.timeline-event');
    items.forEach((item) => observer.observe(item));
    return () => items.forEach((item) => observer.unobserve(item));
  }, [artifacts]);

  const grouped = sections
    .filter((s) => selectedSection === 'All' || s.id === selectedSection)
    .map((section) => ({
      ...section,
      items: artifacts.filter((a) => a.section === section.id),
    }))
    .filter((g) => g.items.length > 0);

  const handleDotClick = useCallback((artifact) => {
    onArtifactClick(artifact);
  }, [onArtifactClick]);

  if (!isHorizontal) {
    return (
      <div className="timeline-vertical">
        <div className="timeline-line-vertical" />
        {grouped.map((group) => (
          <div key={group.id} className="timeline-group-vertical">
            <div className="timeline-section-label-vertical" style={{ borderLeftColor: group.color }}>
              <h3>{group.label}</h3>
              <span>{group.dateRange}</span>
            </div>
            {group.items.map((artifact, idx) => (
              <div
                key={artifact.id}
                className={`timeline-event vertical-event ${visibleItems.has(String(artifact.id)) ? 'visible' : ''}`}
                data-id={artifact.id}
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <button
                  className="timeline-dot-vertical"
                  style={{ backgroundColor: group.color }}
                  onClick={() => handleDotClick(artifact)}
                  aria-label={`View ${artifact.name}`}
                  tabIndex={0}
                />
                <div className="timeline-event-content-vertical">
                  <ArtifactCard artifact={artifact} onClick={onArtifactClick} color={group.color} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  let globalIndex = 0;

  return (
    <div className="timeline-container" ref={scrollContainerRef}>
      <div className="timeline-track">
        <div className="timeline-line" />
        {grouped.map((group) => (
          <div key={group.id} className="timeline-group">
            <div className="timeline-section-label" style={{ color: group.color, borderColor: group.color }}>
              <span className="timeline-section-name">{group.label}</span>
              <span className="timeline-section-date">{group.dateRange}</span>
            </div>
            <div className="timeline-events">
              {group.items.map((artifact) => {
                const gi = globalIndex++;
                return (
                  <div
                    key={artifact.id}
                    className={`timeline-event horizontal-event ${visibleItems.has(String(artifact.id)) ? 'visible' : ''} ${
                      gi % 2 === 0 ? 'event-above' : 'event-below'
                    }`}
                    data-id={artifact.id}
                    style={{ transitionDelay: `${gi * 0.06}s` }}
                  >
                    <button
                      className="timeline-dot"
                      style={{ backgroundColor: group.color }}
                      onClick={() => handleDotClick(artifact)}
                      aria-label={`View ${artifact.name}`}
                      tabIndex={0}
                    />
                    <div className="timeline-date-label">{artifact.date}</div>
                    <ArtifactCard artifact={artifact} onClick={onArtifactClick} color={group.color} index={gi} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
