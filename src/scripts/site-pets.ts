type Pose = 'rest' | 'walk' | 'run' | 'crouch' | 'eat';
type Beat = [time: number, x: number, depth: number, facing: 1 | -1, pose: Pose];
type Actor = { x: number; depth: number; facing: 1 | -1; pose: Pose };
type Scene = { name: string; cat: Beat[]; dog: Beat[]; prop?: 'box' | 'bowl' };

const catHome: Beat = [0, 0, 0, 1, 'rest'];
const dogHome: Beat = [0, 1, 0, -1, 'rest'];
const end = 4600;

const scenes: Scene[] = [
  {
    name: 'chase',
    cat: [catHome, [230, .05, -3, 1, 'walk'], [750, .19, -5, 1, 'crouch'], [1030, .29, -5, 1, 'run'],
      [2240, .91, -4, 1, 'run'], [2460, .91, -4, -1, 'crouch'], [2680, .83, -12, -1, 'run'],
      [4070, .06, -4, -1, 'run'], [end, 0, 0, 1, 'rest']],
    dog: [dogHome, [120, .99, 2, -1, 'run'], [1060, .11, 4, -1, 'run'], [1360, .24, 3, 1, 'run'],
      [2360, .68, 6, 1, 'run'], [2810, .88, 6, 1, 'walk'], [3160, .91, 5, 1, 'crouch'],
      [3730, .95, 0, 1, 'walk'], [end, 1, 0, -1, 'rest']],
  },
  {
    name: 'hide',
    prop: 'box',
    cat: [catHome, [240, .04, -4, 1, 'walk'], [1280, .62, -9, 1, 'run'], [1570, .62, -13, 1, 'crouch'],
      [2290, .62, -13, 1, 'crouch'], [2680, .78, -5, 1, 'walk'], [3080, .74, -8, -1, 'crouch'],
      [3400, .68, -7, -1, 'run'], [4250, .07, -3, -1, 'run'], [end, 0, 0, 1, 'rest']],
    dog: [dogHome, [430, .92, 5, -1, 'walk'], [1780, .67, 10, -1, 'walk'], [2880, .67, 10, -1, 'crouch'],
      [3220, .75, 5, 1, 'walk'], [end, 1, 0, -1, 'rest']],
  },
  {
    name: 'snack',
    prop: 'bowl',
    cat: [catHome, [190, .03, 0, 1, 'walk'], [1260, .44, 0, 1, 'walk'], [1620, .44, 0, 1, 'eat'],
      [3120, .44, 0, 1, 'eat'], [3360, .42, 1, -1, 'walk'], [end, 0, 0, 1, 'rest']],
    dog: [dogHome, [270, .95, 0, -1, 'walk'], [1400, .56, 3, -1, 'walk'], [1760, .56, 3, -1, 'eat'],
      [3120, .56, 3, -1, 'eat'], [3400, .58, 1, 1, 'walk'], [end, 1, 0, -1, 'rest']],
  },
];

const ink = '#422b2a';
const FUR = {
  cat: { light: '#f5cd9a', dark: '#bc8251', cream: '#fff0cf', marking: '#b47d50', ear: '#e79791', nose: '#d7777c' },
  dog: { light: '#df9a55', dark: '#94572f', cream: '#ffe4b3', marking: '#91502e', ear: '#b96b58', nose: '#392428' },
};

function sample(track: Beat[], time: number, spread: (x: number) => number): Actor {
  const index = track.findIndex(([at]) => at > time);
  const [start, x, depth, facing, pose] = track[Math.max(0, index < 0 ? track.length - 1 : index - 1)];
  const [stop, nextX, nextDepth] = track[index < 0 ? track.length - 1 : index];
  const fraction = stop > start ? (time - start) / (stop - start) : 0;
  const eased = fraction * fraction * (3 - 2 * fraction);
  return { x: spread(x + (nextX - x) * eased), depth: depth + (nextDepth - depth) * eased, facing, pose };
}

function oval(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, outline = true) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) ctx.stroke();
}

function shade(ctx: CanvasRenderingContext2D, top: number, bottom: number, light: string, dark: string) {
  const gradient = ctx.createLinearGradient(0, top, 0, bottom);
  gradient.addColorStop(0, light);
  gradient.addColorStop(1, dark);
  return gradient;
}

function drawPet(ctx: CanvasRenderingContext2D, actor: Actor, species: keyof typeof FUR, ground: number, time: number, scale: number) {
  const fur = FUR[species];
  const cat = species === 'cat';
  const running = actor.pose === 'run';
  const moving = running || actor.pose === 'walk';
  const eating = actor.pose === 'eat';
  const low = actor.pose === 'crouch' || eating;
  const cycle = time * (running ? .025 : .016);
  const bounce = moving ? Math.abs(Math.sin(cycle)) * (running ? 4 : 2) : 0;
  const lowering = low ? 6 : 0;
  const bite = eating ? Math.max(0, Math.sin(time * .016)) * 4 : 0;

  ctx.save();
  ctx.translate(actor.x, ground + actor.depth);
  ctx.scale(scale * actor.facing, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 1.45;
  ctx.strokeStyle = ink;
  oval(ctx, -1, 0, 27 - bounce, 3.3, '#0b12165c', false);

  const legs = (far: boolean) => {
    for (const hip of [-13, 11]) {
      const phase = cycle + ((hip < 0) === far ? Math.PI : 0);
      const stride = moving ? Math.sin(phase) * (running ? 10 : 5) : (far ? 3 : 0);
      const lift = moving ? Math.max(0, Math.cos(phase)) * (running ? 8 : 4) : 0;
      const pawX = hip + stride;
      const pawY = -2 - lift;
      ctx.beginPath();
      ctx.moveTo(hip + (far ? 3 : 0), -15 + lowering - bounce);
      ctx.quadraticCurveTo(hip + stride * .25, pawY - 7, pawX, pawY);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = far ? fur.dark : fur.light;
      ctx.lineWidth = 3.75;
      ctx.stroke();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      oval(ctx, pawX + 1, pawY, 3.6, 2.1, far ? fur.dark : fur.cream);
    }
  };

  legs(true);
  ctx.save();
  ctx.translate(0, lowering - bounce);
  const tail = Math.sin(time * (cat ? .007 : .014)) * (cat ? 5 : 8);
  ctx.beginPath();
  ctx.moveTo(-17, -19);
  ctx.bezierCurveTo(-27, -20, -36, -26, -35, -37 + tail);
  ctx.bezierCurveTo(-34, -45 + tail, -27, -42 + tail, -28, -37 + tail);
  ctx.strokeStyle = ink;
  ctx.lineWidth = cat ? 5 : 7;
  ctx.stroke();
  ctx.strokeStyle = fur.light;
  ctx.lineWidth -= 2;
  ctx.stroke();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.45;
  oval(ctx, -2, -19, 20, cat ? 10 : 12, shade(ctx, -31, -9, fur.light, fur.dark));
  oval(ctx, 10, -18, 8, 8, fur.cream, false);
  if (cat) {
    ctx.strokeStyle = fur.marking;
    [-12, -7, -2].forEach(x => {
      ctx.beginPath();
      ctx.moveTo(x, -27);
      ctx.quadraticCurveTo(x + 3, -24, x + 2, -22);
      ctx.stroke();
    });
  }
  ctx.restore();
  legs(false);

  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.35;
  ctx.save();
  ctx.translate(cat ? 17 : 18, -28 + lowering - bounce + (eating ? 9 + bite : 0));
  if (low) ctx.rotate(eating ? .27 : .1);

  if (cat) {
    for (const [x, turn] of [[-8, -1], [5, 1]]) {
      ctx.save();
      ctx.translate(x, -4);
      ctx.scale(turn, 1);
      ctx.beginPath();
      ctx.moveTo(-6, 1);
      ctx.quadraticCurveTo(-3, -8, 4, -16);
      ctx.quadraticCurveTo(7, -10, 6, 2);
      ctx.closePath();
      ctx.fillStyle = fur.light;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3, -2);
      ctx.lineTo(4, -12);
      ctx.lineTo(4, -1);
      ctx.fillStyle = fur.ear;
      ctx.fill();
      ctx.restore();
    }
  }

  oval(ctx, 0, 0, cat ? 13 : 12, cat ? 10 : 11, shade(ctx, -10, 10, fur.light, fur.dark));
  if (!cat) {
    ctx.save();
    ctx.translate(-8, -3);
    ctx.rotate(.29 + Math.sin(cycle) * (moving ? .23 : .06));
    oval(ctx, -2, 4, 5, 10, fur.marking);
    ctx.restore();
  }
  oval(ctx, cat ? 5 : 9, 5, cat ? 8 : 9, cat ? 5 : 6, fur.cream, false);
  const blink = time % (cat ? 2460 : 2810) > (cat ? 2370 : 2720);
  const eye = blink || eating ? .55 : 2.8;
  oval(ctx, 5, -.8, 1.95, eye, '#312631', false);
  if (cat) {
    oval(ctx, -4, -.5, 1.8, eye, '#312631', false);
    if (!blink && !eating) oval(ctx, -4.55, -1.6, .58, .72, '#fff3d7', false);
  }
  if (!blink && !eating) oval(ctx, 4.4, -1.9, .6, .75, '#fff8da', false);
  oval(ctx, cat ? 10 : 15, 4, cat ? 2.05 : 3.4, cat ? 1.5 : 2.45, fur.nose, false);
  if (eating) oval(ctx, cat ? 9 : 14, 7 + bite * .2, 2, 1 + bite * .3, ink, false);
  if (cat) {
    ctx.strokeStyle = '#956b59';
    ctx.lineWidth = .65;
    for (const angle of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(10, 6);
      ctx.lineTo(17, 6 + angle * 2.4);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.restore();
}

function drawBox(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#693d27';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.6;
  ctx.fillStyle = '#d0965c';
  ctx.beginPath();
  ctx.roundRect(-25, -30, 50, 29, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e4af73';
  ctx.beginPath();
  ctx.moveTo(-24, -30);
  ctx.lineTo(-32, -38);
  ctx.lineTo(30, -38);
  ctx.lineTo(24, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#edc68c';
  ctx.fillRect(-7, -36, 12, 13);
  ctx.restore();
}

function drawBowl(ctx: CanvasRenderingContext2D, x: number, y: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#763c37';
  ctx.lineWidth = 1.3;
  oval(ctx, 0, -3, 13, 5, '#df7a59');
  oval(ctx, 0, -7, 14, 3, '#f3a36d');
  for (let i = 0; i < (time > 2750 ? 0 : time > 2200 ? 3 : 5); i++) {
    oval(ctx, -8 + i * 3.7, -7 - (i % 2), 1.25, 1.05, '#835236', false);
  }
  ctx.restore();
}

export function mountSitePets(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let frame = 0;
  let timer = 0;
  let sceneIndex = location.pathname.startsWith('/work') ? 2 : location.pathname.startsWith('/about') ? 1 : 0;
  let active: Scene | undefined;
  let elapsed = 0;

  function draw(scene?: Scene, time = 0) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const ground = height - 9;
    const scale = width < 480 ? .83 : 1.12;
    const span = Math.min(width - 80, 940);
    const edge = (width - span) / 2;
    const left = edge;
    const right = edge + span;
    const middle = width / 2;
    const spread = (x: number) => {
      if (scene?.prop !== 'bowl') return edge + x * span;
      const near = 37 * scale;
      if (x < .44) return left + (middle - near - left) * x / .44;
      if (x > .56) return middle + near + (right - middle - near) * (x - .56) / .44;
      return middle + near * (x - .5) / .06;
    };

    const cat = sample(scene?.cat ?? [catHome], time, spread);
    const dog = sample(scene?.dog ?? [dogHome], time, spread);
    const layers = [
      { depth: cat.depth, paint: () => drawPet(ctx, cat, 'cat', ground, time, scale) },
      { depth: dog.depth, paint: () => drawPet(ctx, dog, 'dog', ground, time, scale) },
    ];

    if (scene?.prop === 'box') layers.push({ depth: 0, paint: () => drawBox(ctx, spread(.62), ground) });
    if (scene?.prop === 'bowl') layers.push({ depth: 8, paint: () => drawBowl(ctx, middle, ground + 3, time) });
    layers.sort((a, b) => a.depth - b.depth).forEach(({ paint }) => paint());
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx?.setTransform(density, 0, 0, density, 0, 0);
    draw(active, elapsed);
  }

  function schedule(delay: number) {
    if (motion.matches || document.hidden) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(play, delay);
  }

  function play() {
    if (motion.matches || document.hidden) return;
    const scene = scenes[sceneIndex];
    sceneIndex = (sceneIndex + 1) % scenes.length;
    active = scene;
    canvas.dataset.scene = scene.name;
    const start = performance.now();

    function tick(now: number) {
      elapsed = Math.max(0, now - start);
      if (elapsed >= end) {
        stop();
        schedule(11000 + Math.random() * 9000);
        return;
      }
      draw(scene, elapsed);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    active = undefined;
    elapsed = 0;
    delete canvas.dataset.scene;
    draw();
  }

  function sync() {
    stop();
    schedule(1100);
  }

  resize();
  addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  schedule(900);
}
