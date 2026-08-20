import { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import './Landing.css';

function FloatingDust() {
  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => {
      const tier = i < 5 ? 0 : i < 16 ? 1 : 2;
      return {
        id: i,
        size: tier === 0 ? 1.8 + Math.random() * 2 : tier === 1 ? 1 + Math.random() * 1 : 0.5 + Math.random() * 0.6,
        left: Math.random() * 100,
        top: Math.random() * 100,
        opacity: tier === 0 ? 0.3 + Math.random() * 0.25 : tier === 1 ? 0.12 + Math.random() * 0.15 : 0.04 + Math.random() * 0.08,
        duration: tier === 0 ? 28 + Math.random() * 22 : tier === 1 ? 22 + Math.random() * 28 : 20 + Math.random() * 30,
        delay: Math.random() * -30,
        drift: -20 + Math.random() * 40,
      };
    }), []);

  return (
    <div className="hero-dust" aria-hidden="true">
      {particles.map(p => (
        <span
          key={p.id}
          className={`dust-particle dust-tier-${p.id < 5 ? 0 : p.id < 16 ? 1 : 2}`}
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function OrnamentalPortal() {
  return (
    <div className="portal-container" aria-hidden="true">
      <div className="portal-glow" />
      <div className="portal-ring portal-ring-outer" />
      <div className="portal-ring portal-ring-mid" />
      <div className="portal-ring portal-ring-inner" />
      <div className="portal-mandala">
        <svg viewBox="0 0 400 400" className="mandala-svg">
          <defs>
            <linearGradient id="mandala-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.15" />
              <stop offset="50%" stopColor="var(--gold-light)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--gold-dark)" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {[0, 30, 60, 90, 120, 150].map(angle => (
            <line
              key={`ln-${angle}`}
              x1="200" y1="60" x2="200" y2="340"
              stroke="url(#mandala-grad)" strokeWidth="0.5"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
          {[80, 120, 160].map(r => (
            <circle
              key={`c1-${r}`}
              cx="200" cy="200" r={r}
              fill="none" stroke="url(#mandala-grad)" strokeWidth="0.4"
              strokeDasharray={r > 100 ? '3 8' : '2 6'}
            />
          ))}
          {[45, 135, 225, 315].map(angle => (
            <g key={`petal-${angle}`} transform={`rotate(${angle} 200 200)`}>
              <ellipse cx="200" cy="120" rx="12" ry="35" fill="none" stroke="url(#mandala-grad)" strokeWidth="0.4" />
              <ellipse cx="200" cy="100" rx="6" ry="18" fill="none" stroke="url(#mandala-grad)" strokeWidth="0.3" />
            </g>
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
            <g key={`spoke-${angle}`} transform={`rotate(${angle} 200 200)`}>
              <line x1="200" y1="90" x2="200" y2="70" stroke="url(#mandala-grad)" strokeWidth="0.3" />
              <circle cx="200" cy="66" r="2.5" fill="none" stroke="url(#mandala-grad)" strokeWidth="0.3" />
            </g>
          ))}
          {[0, 60, 120, 180, 240, 300].map(angle => (
            <g key={`lotus-${angle}`} transform={`rotate(${angle} 200 200)`}>
              <path d="M200 85 Q208 105 200 130 Q192 105 200 85" fill="none" stroke="url(#mandala-grad)" strokeWidth="0.35" />
            </g>
          ))}
          <circle cx="200" cy="200" r="8" fill="none" stroke="url(#mandala-grad)" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="2.5" fill="var(--gold-dark)" opacity="0.15" />
        </svg>
      </div>
      <div className="portal-dust-ring" />
      <div className="portal-arch portal-arch-left" />
      <div className="portal-arch portal-arch-right" />
    </div>
  );
}

function ArchitecturalMotifs() {
  return (
    <div className="hero-architectural" aria-hidden="true">
      <svg className="arch-svg arch-top-right" viewBox="0 0 200 200" fill="none">
        <path d="M0 200 Q100 200 100 100 Q100 200 200 200" stroke="var(--gold)" strokeWidth="0.3" opacity="0.08" />
        <path d="M20 200 Q100 200 100 120 Q100 200 180 200" stroke="var(--gold)" strokeWidth="0.2" opacity="0.05" />
      </svg>
      <svg className="arch-svg arch-bottom-left" viewBox="0 0 300 150" fill="none">
        <path d="M0 0 Q150 150 300 0" stroke="var(--gold)" strokeWidth="0.3" opacity="0.06" />
        <path d="M40 0 Q150 120 260 0" stroke="var(--gold)" strokeWidth="0.2" opacity="0.04" />
      </svg>
    </div>
  );
}

export default function Landing({ onExplore, artifactCount }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const portalRef = useRef(null);
  const dustRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const posRef = useRef({ mouseX: 0.5, mouseY: 0.5, smoothX: 0.5, smoothY: 0.5 });
  const rafRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const progress = Math.min(1, scrollY / (vh * 0.7));
      section.style.opacity = 1 - progress * 0.8;
      section.style.pointerEvents = progress > 0.7 ? 'none' : 'auto';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    posRef.current.mouseX = (e.clientX - rect.left) / rect.width;
    posRef.current.mouseY = (e.clientY - rect.top) / rect.height;
  }, []);

  useEffect(() => {
    const animate = () => {
      const pos = posRef.current;
      pos.smoothX += (pos.mouseX - pos.smoothX) * 0.035;
      pos.smoothY += (pos.mouseY - pos.smoothY) * 0.035;
      const dx = (pos.smoothX - 0.5) * 2;
      const dy = (pos.smoothY - 0.5) * 2;

      if (contentRef.current) {
        contentRef.current.style.transform = `translate(${dx * -5}px, ${dy * -3}px)`;
      }
      if (portalRef.current) {
        portalRef.current.style.transform = `translate(${dx * 8}px, ${dy * 5}px)`;
      }
      if (dustRef.current) {
        dustRef.current.style.transform = `translate(${dx * 3}px, ${dy * 2}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const handleEnter = useCallback(() => {
    setIsTransitioning(true);
    setEntered(true);
    setTimeout(() => onExplore(), 800);
  }, [onExplore]);

  return (
    <section
      className={`hero ${entered ? 'is-entering' : ''} ${isVisible ? 'is-visible' : ''} ${isTransitioning ? 'transitioning' : ''}`}
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      data-cursor-context="museum"
    >
      <div className="hero-bg-base" />
      <div className="hero-bg-grain" />
      <div className="hero-atmosphere" />
      <div className="hero-vignette" />

      <div className="hero-light-rays" aria-hidden="true">
        <div className="light-ray lr-1" />
        <div className="light-ray lr-2" />
        <div className="light-ray lr-3" />
        <div className="light-ray lr-4" />
      </div>

      <div className="hero-ambient-glow" aria-hidden="true" />

      <ArchitecturalMotifs />

      <div ref={portalRef} className="hero-portal-layer">
        <OrnamentalPortal />
      </div>

      <div ref={dustRef} className="hero-dust-layer">
        <FloatingDust />
      </div>

      <div className="hero-editorial" ref={contentRef}>
        <div className="hero-left">
          <div className="hero-exhibition-label entrance-item" style={{ '--delay': '0.3s' }}>
            <span className="exhibition-label-line" />
            <span className="exhibition-label-text">An Interactive Digital Exhibition</span>
          </div>

          <div className="hero-date-compact entrance-item" style={{ '--delay': '0.5s' }}>
            <span className="date-compact-text">2500 BCE</span>
            <span className="date-compact-dash">&mdash;</span>
            <span className="date-compact-text">Present</span>
          </div>

          <h1 className="hero-title entrance-item" style={{ '--delay': '0.65s' }}>
            <span className="title-line title-line-1">Journey</span>
            <span className="title-line title-line-2">Through</span>
            <span className="title-line title-line-3">Indian Art</span>
          </h1>

          <div className="hero-gold-rule entrance-item" style={{ '--delay': '0.8s' }}>
            <span className="gold-rule-line" />
            <span className="gold-rule-diamond" />
            <span className="gold-rule-line" />
          </div>

          <p className="hero-tagline entrance-item" style={{ '--delay': '0.9s' }}>
            Exploring 4,500 years of artistic expression across the Indian subcontinent.
          </p>

          <button
            className="hero-enter-btn entrance-item"
            onClick={handleEnter}
            data-cursor-context="enter"
            aria-label="Enter the exhibition"
            style={{ '--delay': '1.05s' }}
          >
            <span className="enter-btn-text">Enter the Exhibition</span>
            <span className="enter-btn-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>

          <div className="hero-stats entrance-item" style={{ '--delay': '1.2s' }}>
            <div className="hero-stat">
              <span className="hero-stat-number">{artifactCount}</span>
              <span className="hero-stat-label">Artifacts</span>
            </div>
            <div className="hero-stat-sep" />
            <div className="hero-stat">
              <span className="hero-stat-number">05</span>
              <span className="hero-stat-label">Periods</span>
            </div>
            <div className="hero-stat-sep" />
            <div className="hero-stat">
              <span className="hero-stat-number">4500+</span>
              <span className="hero-stat-label">Years</span>
            </div>
          </div>
        </div>

        <div className="hero-right entrance-item" style={{ '--delay': '0.4s' }}>
          <div className="hero-right-ambient" />
        </div>
      </div>

      <div className="hero-scroll-cue entrance-item" style={{ '--delay': '1.5s' }}>
        <div className="scroll-cue-line" />
      </div>
    </section>
  );
}
