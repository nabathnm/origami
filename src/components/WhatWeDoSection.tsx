import { useRef } from 'react';
import { imgImage4 } from '../assets/figma';

type ServiceCard = {
  title: string;
  left: number;
  image?: string;
};

const CARDS: ServiceCard[] = [
  { title: 'eXHIBITION & eXPO', left: 0, image: imgImage4 },
  { title: 'SEMINAR & WEBINAR', left: 402 },
  { title: 'cORPORATE GATHERING', left: 804 },
  { title: 'lAUNCHING EVENT', left: 1206 },
  { title: 'SHOW & CONCERT', left: 1608 },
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
    <section id="what-we-do" aria-labelledby="what-we-do-heading">
      <h2 id="what-we-do-heading" className="section-heading what-heading">
        what we do
      </h2>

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
            <article
              key={card.title}
              className="what-card"
              style={{ left: `${card.left}px` }}
            >
              {card.image && (
                <img
                  src={card.image}
                  alt={card.title}
                  className="what-card-bg"
                />
              )}
              <div className="what-card-gradient" />
              <p className="what-card-label">{card.title}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
