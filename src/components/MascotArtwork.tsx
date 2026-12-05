import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  imgGroup,
  imgGroup1,
  imgGroup10,
  imgGroup11,
  imgGroup2,
  imgGroup3,
  imgGroup4,
  imgGroup5,
  imgGroup6,
  imgGroup7,
  imgGroup8,
  imgGroup9,
  imgPesawatOnly2,
  imgRambut,
  imgRectangle,
  imgRectangle1,
  imgRectangle10,
  imgRectangle11,
  imgRectangle12,
  imgRectangle13,
  imgRectangle14,
  imgRectangle15,
  imgRectangle16,
  imgRectangle17,
  imgRectangle18,
  imgRectangle19,
  imgRectangle2,
  imgRectangle20,
  imgRectangle21,
  imgRectangle22,
  imgRectangle23,
  imgRectangle24,
  imgRectangle25,
  imgRectangle26,
  imgRectangle27,
  imgRectangle28,
  imgRectangle29,
  imgRectangle3,
  imgRectangle4,
  imgRectangle5,
  imgRectangle6,
  imgRectangle7,
  imgRectangle8,
  imgRectangle9,
  imgSkinMuka,
  imgVector,
  imgVector1,
  imgVector10,
  imgVector11,
  imgVector12,
  imgVector13,
  imgVector14,
  imgVector15,
  imgVector16,
  imgVector17,
  imgVector18,
  imgVector19,
  imgVector2,
  imgVector20,
  imgVector21,
  imgVector22,
  imgVector23,
  imgVector24,
  imgVector25,
  imgVector26,
  imgVector27,
  imgVector28,
  imgVector29,
  imgVector3,
  imgVector30,
  imgVector31,
  imgVector32,
  imgVector4,
  imgVector5,
  imgVector6,
  imgVector7,
  imgVector8,
  imgVector9,
} from '../assets/figma';

function maskStyle(
  src: string,
  size: string,
  position?: string,
): CSSProperties {
  return {
    maskImage: `url("${src}")`,
    WebkitMaskImage: `url("${src}")`,
    maskSize: size,
    WebkitMaskSize: size,
    maskPosition: position ?? '0px 0px',
    WebkitMaskPosition: position ?? '0px 0px',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskMode: 'alpha',
  };
}

export default function MascotArtwork() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const updateScale = () => {
      setScale(el.clientWidth / 641);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mascot-stage" aria-hidden="true">
      <div ref={boxRef} className="mascot-size-box">
        <div
          className="mascot-frame"
          style={{ '--mascot-scale-unitless': scale } as CSSProperties}
        >
          {/* Paper Airplane */}
          <div className="mascot-layer" style={{ inset: '44.48% 0 0 28.3%' }}>
            <img src={imgVector} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '69.29% 0 0 21.88%' }}>
            <img src={imgVector1} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '34.56% 0 0 28.3%' }}>
            <img src={imgVector2} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '48.16% 0 0 0' }}>
            <img src={imgVector3} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer"
            style={{ inset: '42.83% 24.24% 10.67% 29.37%', overflow: 'hidden' }}
          >
            <img src={imgRectangle} alt="" className="mascot-layer-img" />
          </div>

          {/* Torso / Jacket Layers */}
          <div className="mascot-layer" style={{ inset: '35.89% 42.93% 42.86% 40.3%' }}>
            <img src={imgVector4} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '35.89% 44.86% 44.15% 42.03%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle1, '107.476px 101.618px', '-11.05px 0px'),
            }}
          >
            <img src={imgRectangle2} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '50.26% 33.09% 44.85% 62.99%' }}>
            <img src={imgVector5} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '50.26% 33.08% 44.85% 62.99%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle3, '25.105px 23.364px'),
            }}
          >
            <img src={imgRectangle4} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '48.49% 36.54% 47.98% 61.39%' }}>
            <img src={imgVector6} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '36.64% 37.47% 48.08% 52.91%' }}>
            <img src={imgVector7} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '36.64% 37.47% 48.07% 52.91%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle5, '61.663px 73.056px'),
            }}
          >
            <img src={imgRectangle6} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '35.62% 42.23% 46.78% 49.62%' }}>
            <img src={imgVector8} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '35.62% 42.22% 46.78% 49.62%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle7, '52.251px 84.142px'),
            }}
          >
            <img src={imgRectangle8} alt="" className="mascot-layer-img" />
          </div>

          {/* Left Shoe / Leg */}
          <div className="mascot-layer" style={{ inset: '66.55% 31.11% 24.39% 62.18%' }}>
            <img src={imgVector9} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '70.48% 31.08% 22.47% 61.34%',
              ...maskStyle(imgVector10, '43.013px 43.323px', '5.376px -18.829px'),
            }}
          >
            <img src={imgVector11} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              top: '69.12%',
              bottom: '25%',
              left: '63.53%',
              right: '31.48%',
              ...maskStyle(imgVector10, '43.013px 43.323px', '-8.661px -12.321px'),
            }}
          >
            <img src={imgVector12} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '66.55% 33.25% 24.64% 62.18%',
              overflow: 'hidden',
              ...maskStyle(imgVector10, '43.013px 43.323px', '0.001px 0px'),
            }}
          >
            <img src={imgRectangle9} alt="" className="mascot-layer-img" />
          </div>

          {/* Arm & Sleeve */}
          <div className="mascot-layer" style={{ inset: '50.96% 32.72% 34.37% 54.6%' }}>
            <img src={imgVector13} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '50.96% 32.71% 34.37% 54.6%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle10, '81.284px 70.138px'),
            }}
          >
            <img src={imgRectangle11} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '57.23% 39.75% 37.88% 54.89%',
              ...maskStyle(imgRectangle10, '81.284px 70.138px', '-1.871px -29.983px'),
            }}
          >
            <img src={imgVector14} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '57.19% 39.72% 37.49% 58.47%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle10, '81.284px 70.138px', '-24.774px -29.815px'),
            }}
          >
            <img src={imgRectangle12} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '57.21% 39.74% 37.83% 58.73%',
              ...maskStyle(imgRectangle10, '81.284px 70.138px', '-26.463px -29.899px'),
            }}
          >
            <img src={imgVector15} alt="" className="mascot-layer-img" />
          </div>

          <div
            className="mascot-layer"
            style={{
              inset: '60.05% 33.78% 29.1% 57.41%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              containerType: 'size',
            }}
          >
            <div
              style={{
                flex: 'none',
                width: 'hypot(27.7385cqw, 61.2121cqh)',
                height: 'hypot(-72.2615cqw, 38.7879cqh)',
                transform: 'rotate(63.75deg)',
                position: 'relative',
              }}
            >
              <img src={imgGroup} alt="" className="mascot-layer-img" />
            </div>
          </div>

          {/* Pants & Right Shoe */}
          <div className="mascot-layer" style={{ inset: '49.65% 41.69% 30.82% 37.11%' }}>
            <img src={imgVector16} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '49.65% 41.69% 30.81% 37.11%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle13, '135.853px 93.383px'),
            }}
          >
            <img src={imgRectangle14} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '62.44% 34.4% 21.7% 52.88%' }}>
            <img src={imgVector17} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '63.05% 28.98% 19% 55.46%',
              ...maskStyle(imgGroup1, '81.52px 75.855px', '-16.496px -2.919px'),
            }}
          >
            <img src={imgGroup2} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '60.34% 41.13% 27.94% 50.63%' }}>
            <img src={imgVector18} alt="" className="mascot-layer-img" />
          </div>

          {/* Raised Hand & Jacket Left Sleeve */}
          <div className="mascot-layer" style={{ inset: '6.29% 67.64% 79.68% 21.12%' }}>
            <img src={imgVector19} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '6.29% 67.62% 79.67% 21.12%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle15, '72.111px 67.073px'),
            }}
          >
            <img src={imgRectangle16} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '15.01% 68.04% 77.85% 25.56%' }}>
            <img src={imgVector20} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '16.8% 53.34% 41.91% 26.38%' }}>
            <img src={imgVector21} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '16.8% 53.33% 41.89% 26.38%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle17, '129.939px 197.368px'),
            }}
          >
            <img src={imgRectangle18} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '29.84% 57.66% 60.03% 39.47%',
              ...maskStyle(imgRectangle17, '129.939px 197.368px', '-83.851px -62.313px'),
            }}
          >
            <img src={imgVector22} alt="" className="mascot-layer-img" />
          </div>

          {/* Neck & Collar */}
          <div className="mascot-layer" style={{ inset: '33.92% 50.04% 62.79% 46.47%' }}>
            <img src={imgVector23} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '34.47% 50.03% 62.76% 46.47%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle19, '22.389px 15.753px', '0px -2.648px'),
            }}
          >
            <img src={imgRectangle20} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '31.54% 52.28% 62.77% 43.98%' }}>
            <img src={imgVector24} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '30.61% 52.07% 62.02% 42.7%',
              ...maskStyle(imgGroup3, '23.975px 27.227px', '8.208px 4.445px'),
            }}
          >
            <img src={imgGroup4} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '34.9% 47.71% 61.62% 48.71%' }}>
            <img src={imgVector25} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '36.63% 47.84% 60.96% 48.31%',
              ...maskStyle(imgGroup5, '22.95px 16.626px', '2.608px -8.27px'),
            }}
          >
            <img src={imgGroup6} alt="" className="mascot-layer-img" />
          </div>

          {/* Head */}
          <div className="mascot-layer" style={{ inset: '0 37.26% 70.69% 36.9%' }}>
            <img src={imgRambut} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '0 37.26% 70.68% 36.9%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle21, '165.612px 140.121px', '0px 0.001px'),
            }}
          >
            <img src={imgRectangle22} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '11.73% 41.88% 63.03% 40.15%' }}>
            <img src={imgSkinMuka} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '11.73% 41.87% 63.01% 40.15%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle23, '115.222px 120.696px', '0px -0.001px'),
            }}
          >
            <img src={imgRectangle24} alt="" className="mascot-layer-img" />
          </div>

          <div className="mascot-layer" style={{ inset: '25.03% 45.01% 66.72% 46.85%' }}>
            <img src={imgVector26} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '25.03% 47.37% 66.7% 46.85%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle25, '52.177px 39.461px'),
            }}
          >
            <img src={imgRectangle26} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '24.35% 46.51% 69.87% 46.54%',
              ...maskStyle(imgRectangle25, '52.177px 39.461px', '2.019px 3.233px'),
            }}
          >
            <img src={imgVector27} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '28.39% 48.5% 66.32% 46.54%',
              ...maskStyle(imgRectangle25, '52.177px 39.461px', '2.019px -16.065px'),
            }}
          >
            <img src={imgVector28} alt="" className="mascot-layer-img" />
          </div>
          <div className="mascot-layer" style={{ inset: '25.29% 46.78% 73.73% 52.36%' }}>
            <img src={imgVector29} alt="" className="mascot-layer-img" />
          </div>

          {/* Eyes */}
          <div className="mascot-layer" style={{ inset: '17.21% 48.68% 75.93% 46.99%' }}>
            <img src={imgVector30} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer"
            style={{
              inset: '15.9% 49.49% 77.93% 46.65%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              containerType: 'size',
            }}
          >
            <div
              style={{
                flex: 'none',
                width: 'hypot(68.1448cqw, 18.8693cqh)',
                height: 'hypot(-31.8552cqw, 81.1307cqh)',
                transform: 'rotate(18.25deg)',
                position: 'relative',
                ...maskStyle(imgGroup7, '27.756px 32.795px', '2.187px 6.275px'),
              }}
              className="mascot-mask-box"
            >
              <img src={imgGroup8} alt="" className="mascot-layer-img" />
            </div>
          </div>

          <div className="mascot-layer" style={{ inset: '19.7% 43.23% 74.76% 53.28%' }}>
            <img src={imgVector31} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer"
            style={{
              inset: '18.2% 43.86% 76.25% 52.89%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              containerType: 'size',
            }}
          >
            <div
              style={{
                flex: 'none',
                width: 'hypot(65.141cqw, 16.8862cqh)',
                height: 'hypot(-34.859cqw, 83.1138cqh)',
                transform: 'rotate(18.25deg)',
                position: 'relative',
                ...maskStyle(imgGroup9, '22.389px 26.453px', '2.515px 7.194px'),
              }}
              className="mascot-mask-box"
            >
              <img src={imgGroup10} alt="" className="mascot-layer-img" />
            </div>
          </div>

          {/* Ear */}
          <div
            className="mascot-layer"
            style={{
              inset: '20.1% 57.12% 75.43% 40.87%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              containerType: 'size',
            }}
          >
            <div
              style={{
                flex: 'none',
                width: 'hypot(85.3461cqw, 4.75821cqh)',
                height: 'hypot(-14.6539cqw, 95.2418cqh)',
                transform: 'rotate(5.29deg)',
                position: 'relative',
              }}
            >
              <img src={imgVector32} alt="" className="mascot-layer-img" />
            </div>
          </div>
          <div
            className="mascot-layer mascot-mask-box"
            style={{
              inset: '20.21% 57.25% 75.52% 41.32%',
              overflow: 'hidden',
              ...maskStyle(imgRectangle27, '12.865px 21.372px', '-2.906px -0.496px'),
            }}
          >
            <img src={imgRectangle28} alt="" className="mascot-layer-img" />
          </div>

          {/* Eyebrows */}
          <div className="mascot-layer" style={{ inset: '14.92% 42.49% 79.96% 48.21%' }}>
            <img src={imgGroup11} alt="" className="mascot-layer-img" />
          </div>

          {/* Jacket Badges */}
          <div
            className="mascot-layer"
            style={{ inset: '39.65% 50.38% 56.1% 46.82%', overflow: 'hidden' }}
          >
            <img src={imgPesawatOnly2} alt="" className="mascot-layer-img" />
          </div>
          <div
            className="mascot-layer"
            style={{
              inset: '38.13% 55.15% 56.42% 41.73%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              containerType: 'size',
            }}
          >
            <div
              style={{
                flex: 'none',
                width: 'hypot(64.9565cqw, 16.0525cqh)',
                height: 'hypot(-35.0435cqw, 83.9475cqh)',
                transform: 'rotate(17.81deg)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <img src={imgRectangle29} alt="" className="mascot-layer-img" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
