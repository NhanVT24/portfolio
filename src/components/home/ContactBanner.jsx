import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ROUTES } from '../../constants/routes';
import { profile } from '../../data/profile';
import Button from '../common/Button';
import Reveal from '../common/Reveal';
import { createBlades, createFireflies, MEADOW_WIDTH, pickFlowers } from './meadow';
import './Meadow.css';

/* Dữ liệu cảnh được sinh 1 lần (seed cố định) → không đổi giữa các lần render. */
const LAYERS = [
  { id: 'back', height: 160, blades: createBlades({ seed: 11, count: 140, height: 160, minH: 40, maxH: 95, width: 6 }), depth: 8 },
  { id: 'mid', height: 170, blades: createBlades({ seed: 23, count: 120, height: 170, minH: 55, maxH: 120, width: 7 }), depth: 18 },
  { id: 'front', height: 190, blades: createBlades({ seed: 37, count: 90, height: 190, minH: 70, maxH: 160, width: 9 }), depth: 32 },
];
const FLOWERS = pickFlowers(LAYERS[2].blades, 9, 5);
const FIREFLIES = createFireflies(18, 99);
const TILT = { stiffness: 140, damping: 18, mass: 0.6 };

/** Một lớp cỏ SVG, dịch chuyển theo con trỏ với biên độ `depth` (parallax). */
function GrassLayer({ layer, x, y, children }) {
  const tx = useTransform(x, (v) => v * layer.depth);
  const ty = useTransform(y, (v) => v * layer.depth * 0.4);
  return (
    <motion.svg
      className={`meadow__grass meadow__grass--${layer.id}`}
      viewBox={`0 0 ${MEADOW_WIDTH} ${layer.height}`}
      preserveAspectRatio="xMidYMax slice"
      style={{ x: tx, y: ty }}
      aria-hidden="true"
    >
      {layer.blades.map((b) => (
        <path
          key={b.id}
          d={b.d}
          className={`blade ${b.shade > 0.66 ? 'blade--light' : b.shade < 0.33 ? 'blade--dark' : ''}`}
          style={{ '--delay': `${b.delay}s`, '--dur': `${b.duration}s` }}
        />
      ))}
      {children}
    </motion.svg>
  );
}

/**
 * Banner kêu gọi liên hệ dạng "đồng cỏ 3D":
 * - Khung nghiêng theo con trỏ (rotateX/rotateY + spring), các lớp cỏ trượt lệch nhau (parallax).
 * - Cỏ đung đưa bằng CSS, gió mạnh hơn khi hover; đom đóm, hoa, trăng/mặt trời theo theme.
 */
export default function ContactBanner() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, TILT);
  const y = useSpring(py, TILT);
  const rotateY = useTransform(x, [-1, 1], [-7, 7]);
  const rotateX = useTransform(y, [-1, 1], [6, -6]);
  const skyX = useTransform(x, (v) => v * -10);
  const glowX = useTransform(x, [-1, 1], ['30%', '70%']);
  const glowY = useTransform(y, [-1, 1], ['20%', '60%']);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    py.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetTilt = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section className="container section meadow-section" aria-labelledby="cta-title">
      <Reveal y={40}>
        <motion.div
          ref={ref}
          className="meadow"
          style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <motion.div className="meadow__sky" style={{ x: skyX }} aria-hidden="true">
            <span className="meadow__orb" />
            <span className="meadow__cloud meadow__cloud--1" />
            <span className="meadow__cloud meadow__cloud--2" />
          </motion.div>
          <motion.div className="meadow__glow" style={{ left: glowX, top: glowY }} aria-hidden="true" />

          <svg className="meadow__hills" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120 Q 200 40 420 100 T 820 80 T 1200 110 V200 H0Z" className="meadow__hill meadow__hill--far" />
            <path d="M0 150 Q 260 90 520 140 T 1200 130 V200 H0Z" className="meadow__hill meadow__hill--near" />
          </svg>

          <div className="meadow__content">
            <p className="meadow__eyebrow">
              <span className="meadow__dot" aria-hidden="true" /> {profile.availability}
            </p>
            <h2 id="cta-title">Cùng tạo ra điều gì đó tuyệt vời nhé?</h2>
            <p className="meadow__text">
              Mình đang tìm kiếm cơ hội thực tập Frontend full-time onsite và có thể bắt đầu ngay. Đừng ngại gửi lời nhắn nhé!
            </p>
            <div className="meadow__actions">
              <Button to={ROUTES.CONTACT} size="lg" icon="send" className="meadow__btn">
                Liên hệ ngay
              </Button>
              <Button to={ROUTES.RESUME} size="lg" variant="ghost" iconRight="arrowRight" className="meadow__btn-ghost">
                Xem hồ sơ
              </Button>
            </div>
          </div>

          {LAYERS.map((layer) => (
            <GrassLayer key={layer.id} layer={layer} x={x} y={y}>
              {layer.id === 'front' &&
                FLOWERS.map((f) => (
                  <g key={`flower-${f.id}`} className="flower" style={{ '--delay': `${f.delay}s`, '--dur': `${f.duration}s` }}>
                    <path
                      d={`M${f.baseX},${layer.height} Q${f.baseX + f.bend / 2},${(layer.height + f.tipY) / 2} ${f.tipX},${f.tipY}`}
                      className="flower__stem"
                    />
                    <circle cx={f.tipX} cy={f.tipY} r={f.size} fill={f.color} />
                    <circle cx={f.tipX} cy={f.tipY} r={f.size * 0.4} className="flower__center" />
                  </g>
                ))}
            </GrassLayer>
          ))}

          <div className="meadow__fireflies" aria-hidden="true">
            {FIREFLIES.map((f) => (
              <span
                key={f.id}
                className="firefly"
                style={{ left: f.left, top: f.top, '--dx': f.dx, '--dy': f.dy, '--dur': f.duration, '--delay': f.delay, '--size': f.size }}
              />
            ))}
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
