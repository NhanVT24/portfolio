import { createRandom } from '../../utils/random';

export const MEADOW_WIDTH = 1200;

/**
 * Sinh các ngọn cỏ dạng path SVG cho một lớp cảnh.
 * Mỗi ngọn là 2 đường cong bậc 2 khép lại → nhọn ở đỉnh, cong theo `bend`.
 */
export function createBlades({ seed, count, height, minH, maxH, width = 7 }) {
  const rand = createRandom(seed);
  const step = MEADOW_WIDTH / count;
  return Array.from({ length: count }, (_, i) => {
    const x = i * step + rand() * step;
    const h = minH + rand() * (maxH - minH);
    const w = width * (0.6 + rand() * 0.8);
    const bend = (rand() - 0.5) * h * 0.5;
    const tipX = x + bend;
    const tipY = height - h;
    const d = [
      `M${(x - w).toFixed(1)},${height}`,
      `Q${(x - w / 3 + bend / 2).toFixed(1)},${(height - h / 2).toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`,
      `Q${(x + w / 3 + bend / 2).toFixed(1)},${(height - h / 2).toFixed(1)} ${(x + w).toFixed(1)},${height}`,
      'Z',
    ].join(' ');
    return {
      id: i,
      d,
      baseX: Number(x.toFixed(1)),
      bend: Number(bend.toFixed(1)),
      tipX,
      tipY,
      delay: -(rand() * 4).toFixed(2),
      duration: (2.6 + rand() * 2.4).toFixed(2),
      shade: rand(),
    };
  });
}

/** Chọn vài ngọn cỏ cao nhất của lớp trước để "nở hoa". */
export const pickFlowers = (blades, amount, seed) => {
  const rand = createRandom(seed);
  const colors = ['#f9a8d4', '#fde68a', '#c4b5fd', '#fca5a5', '#ffffff'];
  return [...blades]
    .sort((a, b) => a.tipY - b.tipY)
    .slice(0, amount)
    .map((b) => ({ ...b, color: colors[Math.floor(rand() * colors.length)], size: 5 + rand() * 4 }));
};

export function createFireflies(count, seed) {
  const rand = createRandom(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(rand() * 100).toFixed(1)}%`,
    top: `${(20 + rand() * 70).toFixed(1)}%`,
    dx: `${((rand() - 0.5) * 120).toFixed(0)}px`,
    dy: `${(-20 - rand() * 80).toFixed(0)}px`,
    duration: `${(5 + rand() * 6).toFixed(1)}s`,
    delay: `${(-rand() * 8).toFixed(1)}s`,
    size: `${(3 + rand() * 4).toFixed(1)}px`,
  }));
}
