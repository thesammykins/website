// From thesammykins/rosterease_website, src/scripts/hero-rotation.ts.
// Distances are in phone widths, time in seconds and angles in radians.
const REST_ROTATION = 0;

function flickRotation(velocity: number, travel: number): number | null {
  if (!Number.isFinite(velocity) || !Number.isFinite(travel)) return null;
  if (Math.abs(velocity) <= 3.6 || Math.abs(travel) <= 0.32) return null;
  return REST_ROTATION + Math.sign(velocity) * Math.PI * 2;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const rest = () => ({ x: 0, y: 0, vx: 0, vy: 0, yaw: REST_ROTATION, twist: 0, roll: 0, tilt: 0 });

export function phoneMotion(buttons: HTMLButtonElement[], wake: () => void, signal: AbortSignal) {
  const bodies = [rest(), rest()];
  let hover: { index: number; yaw: number } | undefined;
  let turn: { index: number; angle: number; elapsed: number } | undefined;
  let drag: {
    id: number; index: number; origin: number; width: number;
    x: number; y: number; dx: number; dy: number;
    time: number; velocity: number; distance: number;
  } | undefined;

  function pose(index: number) {
    const p = bodies[index];
    const side = index ? 1 : -1;
    let yaw = side * 0.065 + p.yaw;
    if (turn?.index === index) {
      const t = Math.max(0, turn.elapsed / 0.97);
      yaw += turn.angle * (1 - (1 - t) ** 2);
    }
    return {
      x: side * 0.565 + p.x,
      y: side * 0.127 + p.y,
      roll: side * 0.02 + p.roll,
      pitch: -p.y * 0.74,
      yaw,
    };
  }

  // The near edges get narrower as a display turns away. Tilt brings the corners closer.
  function halfWidth(yaw: number) {
    return 0.49 * Math.abs(Math.cos(yaw)) + 0.067 * Math.abs(Math.sin(yaw));
  }

  function step(dt: number) {
    if (turn) {
      turn.elapsed += dt;
      if (turn.elapsed >= 0.97) turn = undefined;
    }
    bodies.forEach((p, index) => {
      const held = drag?.index === index ? drag : undefined;
      const x = held ? clamp(held.origin + held.dx * 0.84, 0.26) : 0;
      const y = held ? clamp(held.dy * 0.35, 0.095) : 0;
      const roll = held ? clamp(held.dx * 0.19, 0.09) : 0;
      const yaw = held ? clamp(held.dx * 0.86, 0.49) : hover?.index === index ? hover.yaw : 0;

      // A held phone tracks the finger tightly. Letting go leaves a softer spring.
      p.vx += dt * (held ? 720 * (x - p.x) - 39 * p.vx : -84 * p.x - 9 * p.vx);
      p.x += dt * p.vx;
      if (Math.abs(p.x) > 0.32) {
        p.x = clamp(p.x, 0.32);
        p.vx *= -0.36;
      }
      p.vy += dt * (106 * (y - p.y) - 10 * p.vy);
      p.y = clamp(p.y + dt * p.vy, 0.108);
      p.tilt += dt * (125 * (roll - p.roll) - 8.5 * p.tilt);
      p.roll = clamp(p.roll + p.tilt * dt, 0.205);
      p.twist += dt * (held ? 280 * (yaw - p.yaw) - 26 * p.twist : 101 * (yaw - p.yaw) - 9 * p.twist);
      p.yaw = clamp(p.yaw + p.twist * dt, 0.94);
    });

    const left = pose(0);
    const right = pose(1);
    const overlap = halfWidth(left.yaw) + halfWidth(right.yaw)
      + 0.82 * Math.abs(right.roll - left.roll) - (right.x - left.x);
    if (overlap <= 0) return;
    const [a, b] = bodies;
    a.x -= overlap / 2;
    b.x += overlap / 2;
    const closing = a.vx - b.vx;
    if (closing <= 0) return;
    a.vx -= 0.91 * closing;
    b.vx += 0.91 * closing;
    if (closing > 0.42) {
      const impulse = Math.min(6, closing);
      a.tilt -= impulse * 0.58;
      b.tilt += impulse * 0.58;
      a.twist -= impulse * 1.48;
      b.twist += impulse * 1.48;
      a.vy -= impulse * 0.26;
      b.vy += impulse * 0.26;
    }
  }

  function advance(seconds: number) {
    // Substeps prevent a fast throw from skipping contact on a low frame rate display.
    while (seconds > 0) {
      const dt = Math.min(1 / 150, seconds);
      step(dt);
      seconds -= dt;
    }
    const moving = bodies.some((p, i) => {
      const yaw = p.yaw - (hover?.index === i ? hover.yaw : 0);
      return [p.vx, p.vy, p.twist, p.tilt, p.x, p.y, p.roll, yaw].some((n) => Math.abs(n) > 0.002);
    });
    if (moving || drag || turn) return true;
    if (!hover) bodies.forEach((p) => Object.assign(p, rest()));
    return false;
  }

  function launch(index: number, velocity: number, travel = 0) {
    if (drag || turn) return;
    hover = undefined;
    const p = bodies[index];
    const angle = flickRotation(velocity, travel);
    if (angle !== null) {
      // An outward throw rebounds into the other phone before it turns.
      p.vx = index ? -7.6 : 7.6;
      p.twist += Math.sign(velocity) * 4.5;
      const gap = bodies[1].x - bodies[0].x;
      turn = { index, angle, elapsed: -Math.max(0.045, (0.13 + gap) / 4.3) };
    } else {
      p.vx = clamp(velocity, 3.9);
    }
    wake();
  }

  buttons.forEach((button, index) => {
    const nudge = index ? -3.25 : 3.25;
    button.addEventListener("pointerdown", (event) => {
      if (drag || turn || !event.isPrimary || event.button !== 0) return;
      hover = undefined;
      button.setPointerCapture(event.pointerId);
      drag = {
        id: event.pointerId, index, origin: bodies[index].x, width: button.offsetWidth,
        x: event.clientX, y: event.clientY, dx: 0, dy: 0,
        time: event.timeStamp, velocity: 0, distance: 0,
      };
      wake();
    }, { signal });
    button.addEventListener("pointermove", (event) => {
      if (!drag) {
        if (event.pointerType !== "mouse" || turn) return;
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        hover = { index, yaw: clamp((x - 0.5) * 0.245, 0.12) };
        wake();
        return;
      }
      if (drag.id !== event.pointerId) return;
      const dx = (event.clientX - drag.x) / drag.width;
      const seconds = Math.max(0.007, (event.timeStamp - drag.time) / 1000);
      drag.velocity = 0.4 * drag.velocity + 0.6 * (dx - drag.dx) / seconds;
      drag.time = event.timeStamp;
      drag.dx = dx;
      drag.dy = (event.clientY - drag.y) / drag.width;
      drag.distance = Math.max(drag.distance, Math.abs(dx), Math.abs(drag.dy));
    }, { signal });
    function end(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      const held = drag;
      drag = undefined;
      if (event.type !== "pointerup") return;
      const speed = event.timeStamp - held.time < 85 ? held.velocity : 0;
      if (held.distance < 0.028) launch(index, nudge);
      else launch(index, speed, held.dx);
    }
    button.addEventListener("pointerup", end, { signal });
    button.addEventListener("pointercancel", end, { signal });
    button.addEventListener("lostpointercapture", end, { signal });
    button.addEventListener("pointerleave", () => {
      if (hover?.index !== index) return;
      hover = undefined;
      wake();
    }, { signal });
    button.addEventListener("click", (event) => {
      if (event.detail === 0) launch(index, nudge);
    }, { signal });
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      if (event.shiftKey) launch(index, direction * 7.6, direction);
      else launch(index, direction * 3.25);
    }, { signal });
  });

  return { advance, pose };
}
