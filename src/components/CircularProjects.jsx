import React, { useEffect, useRef } from 'react';
import '../styles/circular-projects.css';

export default function CircularProjects({ items, radius = 570, autoRotateSpeed = 0.018 }) {
  const sectionRef = useRef(null);
  const ringRef = useRef(null);
  const timeoutRef = useRef(null);
  const rotation = useRef(0);
  const scrolling = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const ring = ringRef.current;
    if (!section || !ring || !items.length) return;
    let frame = 0;
    let previousTime = 0;
    let previousScrollY = window.scrollY;
    const onScroll = () => {
      const bounds = section.getBoundingClientRect();
      const deltaY = window.scrollY - previousScrollY;
      previousScrollY = window.scrollY;
      const isVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      if (isVisible && deltaY !== 0) rotation.current += deltaY * 0.45;
      scrolling.current = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => { scrolling.current = false; }, 180);
    };
    const animate = (time) => {
      const delta = previousTime ? Math.min(time - previousTime, 40) : 16;
      previousTime = time;
      if (!scrolling.current) rotation.current += autoRotateSpeed * (delta / 16);
      ring.style.transform = 'rotateY(' + rotation.current + 'deg)';
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    frame = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [autoRotateSpeed, items.length]);

  if (!items.length) return null;
  const angle = 360 / items.length;
  return (
    <section className="circular-projects" ref={sectionRef} aria-label="Selected projects gallery">
      <div className="circular-projects__sticky">
        <div className="circular-projects__topline"><span>SELECTED WORK / 3D PROJECT GALLERY</span><span>SCROLL TO ROTATE <b>↕</b></span></div>
        <div className="circular-projects__scene">
          <div className="circular-projects__ring" ref={ringRef}>
            {items.map((item, index) => (
              <a className="circular-project-card" href={'/projects/' + item.slug + '/'} key={item.slug} aria-label={'Explore ' + item.title}
                style={{ transform: 'translate(-50%, -50%) rotateY(' + (index * angle) + 'deg) translateZ(var(--gallery-radius, ' + radius + 'px))', '--project-color': item.color }}>
                <div className="circular-project-card__image">
                  {item.image ? <img src={item.image} alt={item.label + ' project preview'} loading="lazy" /> :
                    <div className="circular-project-card__art"><span>{item.category.split(' · ')[0].toUpperCase()}</span><strong>{item.word}</strong><i>SELECTED DIGITAL EXPERIENCE</i></div>}
                  <div className="circular-project-card__shade" />
                  <div className="circular-project-card__caption"><span>{String(index + 1).padStart(2, '0')} / {item.category.split(' · ')[0].toUpperCase()}</span><strong>{item.title}</strong><small>EXPLORE PROJECT <b>↗</b></small></div>
                </div>
              </a>
            ))}
          </div>
          <div className="circular-projects__center-mark" aria-hidden="true">TM<span>✳</span></div>
        </div>
        <div className="circular-projects__footer"><span>IDEAS INTO EXPERIENCES.</span><span>{String(items.length).padStart(2, '0')} PROJECTS <b>✳</b></span></div>
      </div>
    </section>
  );
}