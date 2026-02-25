import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const dot = dotRef.current;
    const outline = outlineRef.current;

    const onMove = (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      outline.animate(
        { left: `${e.clientX}px`, top: `${e.clientY}px` },
        { duration: 500, fill: 'forwards' },
      );
    };

    const grow = () => {
      outline.style.width = '60px';
      outline.style.height = '60px';
      outline.style.borderColor = 'rgba(255, 31, 53, 0.8)';
    };

    const shrink = () => {
      outline.style.width = '40px';
      outline.style.height = '40px';
      outline.style.borderColor = 'rgba(255, 31, 53, 0.3)';
    };

    window.addEventListener('mousemove', onMove);

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, .cta-text').forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
        el.addEventListener('mouseenter', grow);
        el.addEventListener('mouseleave', shrink);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-outline" ref={outlineRef} />
    </>
  );
}
