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
  titleLeft: number;
  titleTop: number;
  titleWidth: number;
  bodyCenterLeft: number;
  body: string;
};

const WHY_ITEMS: WhyItem[] = [
  {
    title: '10+ Year Of Experience',
    titleLeft: 235.5,
    titleTop: 286,
    titleWidth: 135,
    bodyCenterLeft: 221,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Nationwide Coverage',
    titleLeft: 432.5,
    titleTop: 286,
    titleWidth: 135,
    bodyCenterLeft: 437,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Profetional Team',
    titleLeft: 630.5,
    titleTop: 286,
    titleWidth: 135,
    bodyCenterLeft: 631,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Creative & Innovative',
    titleLeft: 827.5,
    titleTop: 286,
    titleWidth: 135,
    bodyCenterLeft: 827,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Cross Industry Portofolio',
    titleLeft: 1026.5,
    titleTop: 274,
    titleWidth: 139,
    bodyCenterLeft: 1027,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
  {
    title: 'Fast Respond & Flexible',
    titleLeft: 1221.5,
    titleTop: 275,
    titleWidth: 135,
    bodyCenterLeft: 1222,
    body: 'lorem ipsom dolor sit amet lorem ipsom dolor sit amet lorem ipsom dolor sit amet',
  },
];

export default function WhyOrigamiSection() {
  return (
    <section id="why-origami" aria-labelledby="why-origami-heading">
      <h2 id="why-origami-heading" className="section-heading why-heading">
        why origami
      </h2>

      {/* Trophy Icon */}
      <div className="why-icon-trophy" aria-hidden="true">
        <img src={imgVector34} alt="" className="mascot-layer-img" />
      </div>

      {/* Indonesia Map Icon */}
      <div className="why-icon-map" aria-hidden="true">
        <img src={imgVector35} alt="" className="mascot-layer-img" />
      </div>

      {/* Lightbulb Icon */}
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

      {/* Clock Icon */}
      <div className="why-icon-clock" aria-hidden="true">
        <img src={imgVector33} alt="" />
      </div>

      {WHY_ITEMS.map((item) => (
        <div key={item.title}>
          <h3
            className="why-col-title"
            style={{
              left: `${item.titleLeft}px`,
              top: `${item.titleTop}px`,
              width: `${item.titleWidth}px`,
            }}
          >
            {item.title}
          </h3>
          <p
            className="why-col-body"
            style={{
              left: `${item.bodyCenterLeft}px`,
            }}
          >
            {item.body}
          </p>
        </div>
      ))}
    </section>
  );
}
