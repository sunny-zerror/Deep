/*
 * Turns the loader's route (`loaderLine` in src/data/lines.js) into CSS keyframes that only move and
 * turn finished shapes. The browser plays those on the graphics card, so they stay smooth while the
 * main thread is busy starting the page. Drawing the line with stroke-dashoffset would stutter there.
 *
 *   enter, leave   a window with a straight edge follows the tip of the line; its content moves the
 *                  opposite way, so the curve stands still and is uncovered
 *   right, left    the halves of the ring turn out from behind their own edge
 *   plane          flies along the tip
 *
 * Coordinates are counted from the middle of the screen; `--u` is one pixel of the frame.
 */
const SAMPLES = 36;

const round = (value) => Number(value.toFixed(2));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Slow start, slow end — and back: when is this much of the route done? */
const ease = (time) => (1 - Math.cos(Math.PI * time)) / 2;
const timeAt = (progress) => Math.acos(1 - 2 * progress) / Math.PI;

/** A cubic Bézier curve that can be asked for the point and direction at a distance along it */
function measureCurve(points) {
  const at = (t) => {
    const [a, b, c, d] = [(1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t ** 2, t ** 3];
    return [0, 1].map((axis) => a * points[0][axis] + b * points[1][axis] + c * points[2][axis] + d * points[3][axis]);
  };
  const steps = Array.from({ length: 241 }, (_, i) => at(i / 240));
  const lengths = [0];
  for (let i = 1; i < steps.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(steps[i][0] - steps[i - 1][0], steps[i][1] - steps[i - 1][1]));
  }

  return {
    length: lengths.at(-1),
    at(distance) {
      const i = clamp(
        lengths.findIndex((length) => length >= distance),
        1,
        steps.length - 1,
      );
      const [from, to] = [steps[i - 1], steps[i]];
      const part = clamp((distance - lengths[i - 1]) / (lengths[i] - lengths[i - 1]), 0, 1);
      return {
        x: from[0] + (to[0] - from[0]) * part,
        y: from[1] + (to[1] - from[1]) * part,
        angle: (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI,
      };
    },
  };
}

const move = (x, y) => `translate(calc(${round(x)} * var(--u)),calc(${round(y)} * var(--u)))`;
const turn = (angle) => `rotate(${round(angle)}deg)`;
const keyframes = (name, frames) =>
  `@keyframes ${name}{${frames.map(([time, css]) => `${round(time * 100)}%{${css}}`).join("")}}`;

/** An <svg> cut to the size of a curve, and where it goes */
function drawing(d, points, width) {
  const [xs, ys] = [0, 1].map((axis) => points.map((point) => point[axis]));
  const [x, y] = [Math.min(...xs) - width, Math.min(...ys) - width];
  return { d, box: [x, y, Math.max(...xs) + width - x, Math.max(...ys) + width - y] };
}

/** Everything Loader.jsx needs to draw and move one frame's route. `name` prefixes its keyframes. */
export function createRoute(name, { box, width, radius, enter, leave }) {
  const [centerX, centerY] = [box[2] / 2, box[3] / 2];
  const [enterPoints, leavePoints] = [enter, leave].map((curve) => curve.map(([x, y]) => [x - centerX, y - centerY]));
  const [enterCurve, leaveCurve] = [enterPoints, leavePoints].map(measureCurve);

  const ring = 2 * Math.PI * radius;
  const total = enterCurve.length + ring + leaveCurve.length;
  const ringStart = timeAt(enterCurve.length / total);
  const ringHalf = timeAt((enterCurve.length + ring / 2) / total);
  const ringEnd = timeAt((enterCurve.length + ring) / total);

  /** The tip of the line: a point and direction, and how far around the ring it has got (`orbit`) */
  const tip = (time) => {
    const distance = ease(time) * total;
    if (time <= ringStart) return { ...enterCurve.at(distance), orbit: 0 };
    if (time < ringEnd) return { x: 0, y: radius, angle: 0, orbit: (-360 * (distance - enterCurve.length)) / ring };
    return { ...leaveCurve.at(distance - enterCurve.length - ring), orbit: -360 };
  };

  const times = [...Array.from({ length: SAMPLES + 1 }, (_, i) => i / SAMPLES), ringStart, ringHalf, ringEnd].sort(
    (a, b) => a - b,
  );
  const between = (from, to) => times.filter((time) => time >= from && time <= to);

  /** A window behind the tip, and the opposite move for what's in it. Out of sight before `from`. */
  const windowFrames = (part, from, to) => {
    const frames = between(from, to).map((time) => [time, tip(time)]);
    if (from > 0)
      frames.unshift([0, { ...frames[0][1], hidden: true }], [from - 0.0001, { ...frames[0][1], hidden: true }]);
    if (to < 1) frames.push([1, frames.at(-1)[1]]);
    return [
      keyframes(
        `${name}-${part}`,
        frames.map(([time, { x, y, angle, hidden }]) => [
          time,
          `opacity:${hidden ? 0 : 1};transform:${move(x, y)} ${turn(angle)}`,
        ]),
      ),
      keyframes(
        `${name}-${part}-still`,
        frames.map(([time, { x, y, angle }]) => [time, `transform:${turn(-angle)} ${move(-x, -y)}`]),
      ),
    ];
  };

  /** Half a ring, turning out of hiding from `from` to `to` */
  const halfFrames = (part, from, to, offset) =>
    keyframes(`${name}-${part}`, [
      [0, "opacity:0;transform:rotate(180deg)"],
      [from - 0.0001, "opacity:0;transform:rotate(180deg)"],
      ...between(from, to).map((time) => [
        time,
        `opacity:1;transform:${turn(180 + clamp(tip(time).orbit + offset, -180, 0))}`,
      ]),
      [1, "opacity:1;transform:rotate(0deg)"],
    ]);

  const css = [
    keyframes(
      `${name}-plane`,
      times.map((time) => {
        const { x, y, angle, orbit } = tip(time);
        return [time, `transform:${turn(orbit)} ${move(x, y)} ${turn(angle)}`];
      }),
    ),
    ...windowFrames("enter", 0, ringStart),
    ...windowFrames("leave", ringEnd, 1),
    halfFrames("right", ringStart, ringHalf, 0),
    halfFrames("left", ringHalf, ringEnd, 180),
  ].join("");

  const curve = ([, b, c, d]) => `C${[b, c, d].map((point) => point.join(" ")).join(" ")}`;
  return {
    css,
    unit: `max(100vw / ${box[2]}, 100svh / ${box[3]})`,
    width,
    radius,
    /** Reaches the corners of the screen */
    cover: Math.ceil(Math.hypot(centerX, centerY) * 1.03),
    /** Longer than either curve */
    reach: box[2] * 1.1,
    // h2: a little further, under the ring, so no seam shows
    enter: drawing(`M${enterPoints[0].join(" ")}${curve(enterPoints)}h2`, enterPoints, width),
    leave: drawing(`M${leavePoints[0].join(" ")}${curve(leavePoints)}`, leavePoints, width),
  };
}
