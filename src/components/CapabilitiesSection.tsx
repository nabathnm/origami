import type { CSSProperties } from 'react';
import {
  imgImage26,
  imgImage27,
  imgImage28,
  imgImage29,
  imgWhatsAppImage20261125At0342211,
  imgWhatsAppImage20261125At0404071,
  imgWhatsAppImage20261125At0423081,
} from '../assets/figma';

type TilePhoto = {
  src: string;
  imgStyle: CSSProperties;
};

type CapabilityItem = {
  restingLabel: string;
  marqueeLabel: string;
  isLast?: boolean;
  isConceptPhoto?: boolean;
  photos: TilePhoto[];
};

const PHOTO_IMAGE_26: TilePhoto = {
  src: imgImage26,
  imgStyle: {
    position: 'absolute',
    left: '-0.18%',
    top: 0,
    width: '100.36%',
    height: '120.69%',
    maxWidth: 'none',
  },
};

const PHOTO_WA_0404: TilePhoto = {
  src: imgWhatsAppImage20261125At0404071,
  imgStyle: {
    position: 'absolute',
    left: 0,
    top: '-0.34%',
    width: '100%',
    height: '121.23%',
    maxWidth: 'none',
  },
};

const PHOTO_IMAGE_27: TilePhoto = {
  src: imgImage27,
  imgStyle: {
    position: 'absolute',
    left: '-15.47%',
    top: '-108.32%',
    width: '115.68%',
    height: '249.32%',
    maxWidth: 'none',
  },
};

const CAPABILITIES: CapabilityItem[] = [
  {
    restingLabel: 'event Management',
    marqueeLabel: 'event Management',
    photos: [PHOTO_IMAGE_26],
  },
  {
    restingLabel: 'Venue Aragement',
    marqueeLabel: 'Venue Aragement',
    photos: [PHOTO_IMAGE_26, PHOTO_WA_0404],
  },
  {
    restingLabel: 'Talent & Support',
    marqueeLabel: 'Talent & Support',
    photos: [
      PHOTO_IMAGE_26,
      {
        src: imgWhatsAppImage20261125At0342211,
        imgStyle: {
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        },
      },
    ],
  },
  {
    restingLabel: 'Technical Production',
    marqueeLabel: 'Technical Production',
    photos: [PHOTO_IMAGE_26, PHOTO_WA_0404, PHOTO_IMAGE_27],
  },
  {
    restingLabel: 'Content Documentation',
    marqueeLabel: 'Content Documentation',
    photos: [
      PHOTO_IMAGE_27,
      {
        src: imgWhatsAppImage20261125At0423081,
        imgStyle: {
          position: 'absolute',
          left: '-11.66%',
          top: '-16.33%',
          width: '122.77%',
          height: '198.08%',
          maxWidth: 'none',
        },
      },
    ],
  },
  {
    restingLabel: 'Visual Concept & Decoration',
    marqueeLabel: 'Visual Concept & Decoration',
    isConceptPhoto: true,
    photos: [
      {
        src: imgImage29,
        imgStyle: {
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        },
      },
    ],
  },
  {
    restingLabel: 'event Consultan',
    marqueeLabel: 'Event Consultant',
    isLast: true,
    photos: [
      PHOTO_IMAGE_26,
      PHOTO_WA_0404,
      PHOTO_IMAGE_27,
      {
        src: imgImage28,
        imgStyle: {
          position: 'absolute',
          left: '-0.2%',
          top: '-51.66%',
          width: '100%',
          height: '241.01%',
          maxWidth: 'none',
        },
      },
    ],
  },
];

type CapabilitiesSectionProps = {
  highlightedIndex: number | null;
  onSelectCapability: (index: number | null) => void;
};

function CapabilityMarqueeSet({ item }: { item: CapabilityItem }) {
  return (
    <div className="cap-marquee-group">
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="cap-tile">
          <span className="cap-tile-text">{item.marqueeLabel}</span>
          <div
            className={`cap-tile-img-box ${item.isConceptPhoto ? 'is-concept' : ''}`}
          >
            {item.photos.map((photo, photoIdx) => (
              <img key={photoIdx} src={photo.src} alt="" style={photo.imgStyle} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CapabilitiesSection({
  highlightedIndex,
  onSelectCapability,
}: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      className="cap-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="section-container">
        <h2 id="capabilities-heading" className="section-heading">
          Our capabilities
        </h2>
      </div>

      <div className="cap-list">
        {CAPABILITIES.map((item, idx) => {
          const isHighlighted = highlightedIndex === idx;

          return (
            <div
              key={item.marqueeLabel}
              className={`cap-row ${item.isLast ? 'is-last' : ''} ${
                isHighlighted ? 'is-highlighted' : ''
              }`}
              onClick={() => onSelectCapability(isHighlighted ? null : idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCapability(isHighlighted ? null : idx);
                }
              }}
            >
              <div className="cap-resting">
                <p className="cap-resting-text">{item.restingLabel}</p>
              </div>

              <div className="cap-hover-marquee" aria-hidden="true">
                <div className="cap-marquee-track">
                  <CapabilityMarqueeSet item={item} />
                  <CapabilityMarqueeSet item={item} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
