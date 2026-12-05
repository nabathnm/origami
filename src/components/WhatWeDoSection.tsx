import { useRef } from 'react';
import { imgImage4 } from '../assets/figma';

type ServiceCard = {
  title: string;
  image: string;
  isFigmaCrop?: boolean;
};

const CARDS: ServiceCard[] = [
  {
    title: 'eXHIBITION & eXPO',
    image: imgImage4,
    isFigmaCrop: true,
  },
  {
    title: 'SEMINAR & WEBINAR',
    image: 'https://picsum.photos/seed/origami-seminar/800/750',
  },
  {
    title: 'cORPORATE GATHERING',
    image: 'https://picsum.photos/seed/origami-corporate/800/750',
  },
  {
    title: 'lAUNCHING EVENT',
    image: 'https://picsum.photos/seed/origami-launching/800/750',
  },
  {
    title: 'SHOW & CONCERT',
    image: 'https://picsum.photos/seed/origami-concert/800/750',
  },
];

export default function WhatWeDoSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: event.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragState.current.active) return;
    event.preventDefault();
    const x = event.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="what-we-do"
      className="what-section"
      aria-labelledby="what-we-do-heading"
    >
      <div className="section-container">
        <h2 id="what-we-do-heading" className="section-heading">
          what we do
        </h2>
      </div>

      <div className="what-scroll-shell">
        <div
          ref={scrollerRef}
          className="what-scroll-container"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          <div className="what-cards-track">
            {CARDS.map((card) => (
              <article key={card.title} className="what-card">
                <img
                  src={card.image}
                  alt={card.title}
                  loading={card.isFigmaCrop ? undefined : 'lazy'}
                  decoding="async"
                  className={`what-card-bg ${card.isFigmaCrop ? 'is-figma-crop' : ''}`}
                />
                <div className="what-card-gradient" />
                <p className="what-card-label">{card.title}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
