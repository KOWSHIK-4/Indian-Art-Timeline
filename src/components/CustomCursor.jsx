import { useEffect, useRef, useState, useCallback } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const rippleRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isButtonHover, setIsButtonHover] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const posRef = useRef({ mouseX: 0, mouseY: 0, ringX: 0, ringY: 0 });
  const rafRef = useRef(null);

  const checkHover = useCallback((e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el) return;

    const card = el.closest('.artifact-card');
    const btn = el.closest('button, a, [role="button"], .filter-chip');
    const input = el.closest('input');
    const enterCtx = el.closest('[data-cursor-context="enter"]');
    const artworkCtx = el.closest('.museum-artwork-container');
    const museumCtx = el.closest('[data-cursor-context="museum"]');

    if (enterCtx) {
      setIsHovering(false);
      setIsButtonHover(true);
      setCursorText('ENTER');
    } else if (artworkCtx) {
      setIsHovering(true);
      setIsButtonHover(false);
      setCursorText('VIEW');
    } else if (card) {
      setIsHovering(true);
      setIsButtonHover(false);
      setCursorText('VIEW');
    } else if (btn) {
      setIsHovering(false);
      setIsButtonHover(true);
      setCursorText('');
    } else if (input) {
      setIsHovering(false);
      setIsButtonHover(false);
      setCursorText('');
    } else if (museumCtx) {
      setIsHovering(false);
      setIsButtonHover(false);
      setCursorText('');
    } else {
      setIsHovering(false);
      setIsButtonHover(false);
      setCursorText('');
    }
  }, []);

  useEffect(() => {
    const isSmallScreen =
      window.matchMedia('(hover:none)').matches ||
      window.matchMedia('(pointer:coarse)').matches ||
      window.innerWidth < 768;
    setIsTouchDevice(isSmallScreen);
    if (isSmallScreen) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const pos = posRef.current;

    const onMove = (e) => {
      pos.mouseX = e.clientX;
      pos.mouseY = e.clientY;
      dot.style.transform = `translate(${pos.mouseX}px, ${pos.mouseY}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      pos.ringX += (pos.mouseX - pos.ringX) * 0.14;
      pos.ringY += (pos.mouseY - pos.ringY) * 0.14;
      ring.style.transform = `translate(${pos.ringX}px, ${pos.ringY}px) translate(-50%, -50%)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    const onDown = (e) => {
      setIsClicking(true);
      if (rippleRef.current) {
        const r = rippleRef.current;
        r.style.left = `${e.clientX}px`;
        r.style.top = `${e.clientY}px`;
        r.classList.remove('active');
        void r.offsetWidth;
        r.classList.add('active');
      }
    };
    const onUp = () => setIsClicking(false);

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mousemove', checkHover, { passive: true });
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousemove', checkHover);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [checkHover]);

  if (isTouchDevice) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`cursor-ring ${isHovering ? 'card-hover' : ''} ${isButtonHover ? 'btn-hover' : ''} ${isClicking ? 'clicking' : ''}`}
      >
        {cursorText && <span className="cursor-label">{cursorText}</span>}
      </div>
      <div
        ref={dotRef}
        className={`cursor-dot ${isClicking ? 'clicking' : ''}`}
      />
      <div ref={rippleRef} className="cursor-ripple" />
    </>
  );
}
