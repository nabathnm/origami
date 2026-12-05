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
  boxStyle: CSSProperties;
  imgStyle: CSSProperties;
};

type CapabilityItem = {
  restingLabel: string;
  marqueeLabel: string;
  isTall?: boolean;
  isLast?: boolean;
  tileWidth: number;
  textLeft: number;
  textWidth: number;
  textCenter?: boolean;
  photos: TilePhoto[];
};

const PHOTO_IMAGE_26_BOX: CSSProperties = {
  left: 552,
  top: 12,
  width: 117,
  height: 73,
};

const PHOTO_IMAGE_26_ALT_BOX: CSSProperties = {
  left: 552,
  top: 14,
  width: 117,
  height: 73,
};

const PHOTO_IMAGE_26_IMG: CSSProperties = {
  position: 'absolute',
  left: '-0.18%',
  top: 0,
  width: '100.36%',
  height: '120.69%',
  maxWidth: 'none',
};

const PHOTO_WA_0404_BOX: CSSProperties = {
  left: 552,
  top: 12,
  width: 118,
  height: 73,
};

const PHOTO_WA_0404_ALT_BOX: CSSProperties = {
  left: 552,
  top: 14,
  width: 118,
  height: 73,
};

const PHOTO_WA_0404_IMG: CSSProperties = {
  position: 'absolute',
  left: 0,
  top: '-0.34%',
  width: '100%',
  height: '121.23%',
  maxWidth: 'none',
};

const PHOTO_IMAGE_27_BOX: CSSProperties = {
  left: 552,
  top: 14,
  width: 118,
  height: 73,
};

const PHOTO_IMAGE_27_IMG: CSSProperties = {
  position: 'absolute',
  left: '-15.47%',
  top: '-108.32%',
  width: '115.68%',
  height: '249.32%',
  maxWidth: 'none',
};

const CAPABILITIES: CapabilityItem[] = [
  {
    restingLabel: ' event Management',
    marqueeLabel: ' event Management',
    tileWidth: 695.968,
    textLeft: 268.5,
    textWidth: 537,
    textCenter: true,
    photos: [
      {
        src: imgImage26,
        boxStyle: PHOTO_IMAGE_26_BOX,
        imgStyle: PHOTO_IMAGE_26_IMG,
      },
    ],
  },
  {
    restingLabel: 'Venue Aragement',
    marqueeLabel: 'Venue Aragement',
    isTall: true,
    tileWidth: 695.968,
    textLeft: 238,
    textWidth: 476,
    textCenter: true,
    photos: [
      {
        src: imgImage26,
        boxStyle: PHOTO_IMAGE_26_BOX,
        imgStyle: PHOTO_IMAGE_26_IMG,
      },
      {
        src: imgWhatsAppImage20261125At0404071,
        boxStyle: PHOTO_WA_0404_BOX,
        imgStyle: PHOTO_WA_0404_IMG,
      },
    ],
  },
  {
    restingLabel: 'Talent & Support',
    marqueeLabel: 'Talent & Support',
    tileWidth: 695.968,
    textLeft: 238,
    textWidth: 476,
    textCenter: true,
    photos: [
      {
        src: imgImage26,
        boxStyle: PHOTO_IMAGE_26_BOX,
        imgStyle: PHOTO_IMAGE_26_IMG,
      },
      {
        src: imgWhatsAppImage20261125At0342211,
        boxStyle: { left: 552, top: 13, width: 118, height: 72 },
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
    tileWidth: 695.968,
    textLeft: 268,
    textWidth: 476,
    textCenter: true,
    photos: [
      {
        src: imgImage26,
        boxStyle: PHOTO_IMAGE_26_ALT_BOX,
        imgStyle: PHOTO_IMAGE_26_IMG,
      },
      {
        src: imgWhatsAppImage20261125At0404071,
        boxStyle: PHOTO_WA_0404_ALT_BOX,
        imgStyle: PHOTO_WA_0404_IMG,
      },
      {
        src: imgImage27,
        boxStyle: PHOTO_IMAGE_27_BOX,
        imgStyle: PHOTO_IMAGE_27_IMG,
      },
    ],
  },
  {
    restingLabel: 'Content Documentation',
    marqueeLabel: 'Content Documentation',
    isTall: true,
    tileWidth: 792,
    textLeft: 312.5,
    textWidth: 585,
    textCenter: true,
    photos: [
      {
        src: imgImage27,
        boxStyle: { left: 651, top: 12, width: 118, height: 73 },
        imgStyle: PHOTO_IMAGE_27_IMG,
      },
      {
        src: imgWhatsAppImage20261125At0423081,
        boxStyle: { left: 651, top: 12, width: 118, height: 73 },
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
    tileWidth: 912,
    textLeft: 374,
    textWidth: 708,
    textCenter: true,
    photos: [
      {
        src: imgImage29,
        boxStyle: { left: 781, top: 13, width: 94, height: 70 },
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
    restingLabel: ' event Consultan',
    marqueeLabel: 'Event Consultant',
    isLast: true,
    tileWidth: 695.968,
    textLeft: 268,
    textWidth: 476,
    textCenter: true,
    photos: [
      {
        src: imgImage26,
        boxStyle: PHOTO_IMAGE_26_ALT_BOX,
        imgStyle: PHOTO_IMAGE_26_IMG,
      },
      {
        src: imgWhatsAppImage20261125At0404071,
        boxStyle: PHOTO_WA_0404_ALT_BOX,
        imgStyle: PHOTO_WA_0404_IMG,
      },
      {
        src: imgImage27,
        boxStyle: PHOTO_IMAGE_27_BOX,
        imgStyle: PHOTO_IMAGE_27_IMG,
      },
      {
        src: imgImage28,
        boxStyle: { left: 552, top: 13, width: 118, height: 74 },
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

export default function CapabilitiesSection({
  highlightedIndex,
  onSelectCapability,
}: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading">
      <h2 id="capabilities-heading" className="section-heading cap-heading">
        Our capabilities
      </h2>

      <div className="cap-list">
        {CAPABILITIES.map((item, idx) => {
          const isHighlighted = highlightedIndex === idx;
          const tileCssVars = {
            '--tile-width': `${item.tileWidth}px`,
            '--cap-duration': `${(item.tileWidth / 80).toFixed(2)}s`,
          } as CSSProperties;

          return (
            <div
              key={item.marqueeLabel}
              className={`cap-row ${item.isTall ? 'is-tall' : ''} ${
                item.isLast ? 'is-last' : ''
              } ${isHighlighted ? 'is-highlighted' : ''}`}
              style={tileCssVars}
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
                  {[0, 1, 2, 3].map((copy) => (
                    <div
                      key={copy}
                      className="cap-tile"
                      style={{ width: `${item.tileWidth}px` }}
                    >
                      <p
                        className="cap-tile-text"
                        style={{
                          left: `${item.textLeft}px`,
                          width: `${item.textWidth}px`,
                          transform: item.textCenter ? 'translateX(-50%)' : undefined,
                        }}
                      >
                        {item.marqueeLabel}
                      </p>
                      {item.photos.map((photo, photoIdx) => (
                        <div
                          key={photoIdx}
                          className="cap-tile-img-box"
                          style={photo.boxStyle}
                        >
                          <img src={photo.src} alt="" style={photo.imgStyle} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
