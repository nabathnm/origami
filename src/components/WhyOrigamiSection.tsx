import type { ReactNode } from 'react';
import {
  imgGroup12,
  imgGroup13,
  imgGroup14,
  imgGroup15,
  imgVector33,
  imgVector34,
  imgVector35,
} from '../assets/figma';

type WhyItem = {
  title: string;
  body: string;
  icon?: ReactNode;
};

const WHY_ITEMS: WhyItem[] = [
  {
    title: '10+ Year Of Experience',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
    icon: (
      <div className="why-icon-trophy" aria-hidden="true">
        <img src={imgVector34} alt="" className="mascot-layer-img" style={{ position: 'static' }} />
      </div>
    ),
  },
  {
    title: 'Nationwide Coverage',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
    icon: (
      <div className="why-icon-map" aria-hidden="true">
        <img src={imgVector35} alt="" className="mascot-layer-img" style={{ position: 'static' }} />
      </div>
    ),
  },
  {
    title: 'Profetional Team',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Creative & Innovative',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
    icon: (
      <div className="why-icon-bulb" aria-hidden="true">
        <div className="why-bulb-top">
          <img src={imgGroup15} alt="" className="mascot-layer-img" />
        </div>
        <div className="why-bulb-base1">
          <img src={imgGroup12} alt="" className="mascot-layer-img" />
        </div>
        <div className="why-bulb-base2">
          <img src={imgGroup13} alt="" className="mascot-layer-img" />
        </div>
        <div className="why-bulb-base3">
          <img src={imgGroup14} alt="" className="mascot-layer-img" />
        </div>
      </div>
    ),
  },
  {
    title: 'Cross Industry Portofolio',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Fast Respond & Flexible',
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
    icon: (
      <div className="why-icon-clock" aria-hidden="true">
        <img src={imgVector33} alt="" />
      </div>
    ),
  },
];

export default function WhyOrigamiSection() {
  return (
    <section
      id="why-origami"
      className="section-container why-section"
      aria-labelledby="why-origami-heading"
    >
      <h2 id="why-origami-heading" className="section-heading">
        why origami
      </h2>

      <div className="why-grid">
        {WHY_ITEMS.map((item) => (
          <article key={item.title} className="why-card">
            <div className={`why-card-icon-slot ${item.icon ? '' : 'is-empty'}`}>
              {item.icon}
            </div>
            <h3 className="why-card-title">{item.title}</h3>
            <p className="why-card-body">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
