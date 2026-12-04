type Pose = 'rest' | 'walk' | 'run' | 'crouch' | 'eat' | 'jump' | 'wag' | 'lie';
type Beat = [time: number, x: number, depth: number, facing: 1 | -1, pose: Pose];
type Actor = { x: number; depth: number; facing: 1 | -1; pose: Pose; progress: number };
type Scene = { name: string; cat: Beat[]; dog: Beat[]; prop?: 'box' | 'bowl' };

const catHome: Beat = [0, 0, 0, 1, 'rest'];
const dogHome: Beat = [0, 1, 0, -1, 'rest'];
const end = 4800;
const pace = 1.65;
const napLength = 60000;

const returnScene: Scene = {
  name: 'return',
  cat: [[0, .06, -3, 1, 'run'], [1150, .28, -3, 1, 'run'], [1710, .39, -2, 1, 'crouch'],
    [2090, .39, -3, 1, 'jump'], [2680, .53, -4, 1, 'wag'], [end, .53, -4, 1, 'rest']],
  dog: [[0, .87, 4, -1, 'run'], [1710, .64, 5, -1, 'run'], [2370, .60, 6, -1, 'wag'],
    [end, .60, 6, -1, 'rest']],
};

const scenes: Scene[] = [
  {
    name: 'chase',
    cat: [catHome, [160, .02, -4, 1, 'walk'], [950, .24, -3, 1, 'crouch'], [1390, .24, -3, 1, 'jump'],
      [2000, .44, -8, 1, 'wag'], [2870, .44, -8, 1, 'crouch'], [3150, .44, -8, -1, 'jump'],
      [3700, .22, -3, -1, 'walk'], [end, .02, 0, -1, 'rest']],
    dog: [dogHome, [220, .99, 4, -1, 'walk'], [1340, .72, 4, -1, 'wag'], [2040, .72, 4, -1, 'crouch'],
      [2450, .72, 4, -1, 'jump'], [3090, .54, 6, -1, 'wag'], [3870, .54, 6, 1, 'walk'],
      [end, .80, 0, 1, 'rest']],
  },
  {
    name: 'hide',
    prop: 'box',
    cat: [catHome, [240, .04, -4, 1, 'walk'], [1280, .62, -9, 1, 'run'], [1570, .62, -13, 1, 'crouch'],
      [2290, .62, -13, 1, 'crouch'], [2680, .78, -5, 1, 'walk'], [3080, .74, -8, -1, 'crouch'],
      [3400, .68, -7, -1, 'run'], [4250, .07, -3, -1, 'run'], [end, 0, 0, 1, 'rest']],
    dog: [dogHome, [430, .92, 5, -1, 'walk'], [1780, .67, 10, -1, 'wag'], [2880, .67, 10, -1, 'crouch'],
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

const frameWidth = 144;
const frameHeight = 112;

function sample(track: Beat[], time: number, spread: (x: number) => number): Actor {
  const index = track.findIndex(([at]) => at > time);
  const [start, x, depth, facing, pose] = track[Math.max(0, index < 0 ? track.length - 1 : index - 1)];
  const [stop, nextX, nextDepth] = track[index < 0 ? track.length - 1 : index];
  const fraction = stop > start ? (time - start) / (stop - start) : 0;
  const eased = fraction * fraction * (3 - 2 * fraction);
  return { x: spread(x + (nextX - x) * eased), depth: depth + (nextDepth - depth) * eased, facing, pose, progress: fraction };
}

function oval(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, outline = true) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) ctx.stroke();
}

function drawPet(
  ctx: CanvasRenderingContext2D,
  actor: Actor,
  sheet: HTMLImageElement,
  ground: number,
  time: number,
  width: number,
) {
  const running = actor.pose === 'run';
  const moving = running || actor.pose === 'walk';
  const phase = time / (running ? 148 : 213);
  const wag = 5 + Math.floor(time / 205) % 2;
  const frames: Partial<Record<Pose, number>> = { eat: 3, crouch: 2, jump: 4, wag, lie: 7, rest: 5 };
  const frame = frames[actor.pose] ?? Math.floor(phase) % 2;
  const height = width * frameHeight / frameWidth;
  const jump = actor.pose === 'jump' ? Math.sin(Math.PI * actor.progress) * 31 : 0;
  const bob = moving ? Math.sin(phase * Math.PI) ** 2 * (running ? 5 : 2.5) : jump;
  const bite = actor.pose === 'eat' ? Math.sin(time / 93) * 1.5 : 0;
  const foot = 5 * width / frameWidth;

  ctx.save();
  ctx.translate(actor.x, ground + actor.depth);
  oval(ctx, 0, -1, width * .34 - bob * .45, 2.7, '#15101c58', false);
  ctx.scale(actor.facing, 1);
  ctx.translate(0, -bob + bite);
  if (running) ctx.rotate(-.06);
  ctx.drawImage(
    sheet,
    frame * frameWidth, 0, frameWidth, frameHeight,
    -width / 2, -height + foot, width, height,
  );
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

export async function mountSitePets(canvas: HTMLCanvasElement, perch: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const perchCtx = perch.getContext('2d');
  const { cat: catSource, dog: dogSource } = canvas.dataset;
  if (!ctx || !perchCtx || !catSource || !dogSource) return;

  const catSheet = new Image();
  const dogSheet = new Image();
  catSheet.src = catSource;
  dogSheet.src = dogSource;
  try {
    await Promise.all([catSheet.decode(), dogSheet.decode()]);
  } catch {
    return;
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let frame = 0;
  let timer = 0;
  let scrollTimer = 0;
  let animationStart = 0;
  let elapsed = 0;
  let currentGround = 0;
  let startGround = 0;
  let destinationGround = 0;
  let nextScene = location.pathname.startsWith('/work') ? 2 : location.pathname.startsWith('/about') ? 1 : 0;
  let active: Scene | undefined;
  let lastStopHeight = -1;
  let lane = .5;
  let acts = 0;
  let resting = false;
  let sleepUntil = 0;
  let restPhoto: Element | undefined;

  const clampGround = (y: number) => Math.min(height - 20, Math.max(133, y));
  const outOfView = (y: number) => y - scrollY < 50 || y - scrollY > height + 90;

  function groundAt(time: number) {
    const travel = Math.min(1, time / 1550);
    const approach = travel * travel * (3 - 2 * travel);
    return startGround + (destinationGround - startGround) * approach;
  }

  function chooseGround() {
    const available = Math.max(1, height - 157);
    const choices = Array.from(document.querySelectorAll('main figure, main .doors'));
    const ledges = choices.map(node => node.getBoundingClientRect().bottom).filter(y => y > 133 && y < height - 24);
    const candidate = ledges.length && Math.random() > .45
      ? ledges[Math.floor(Math.random() * ledges.length)]
      : 133 + Math.random() * available;
    return scrollY + clampGround(Math.abs(candidate - lastStopHeight) >= available * .2 ? candidate : 133 + ((candidate - 133 + available * .5) % available));
  }

  function draw(scene?: Scene, time = 0) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    if (!scene && !motion.matches) return;
    ctx.globalAlpha = scene ? Math.min(1, time / 170, (end - time) / 200) : 1;

    const catWidth = width < 480 ? 84 : 104;
    const dogWidth = catWidth + 9;
    const span = Math.min(width - dogWidth - 14, width * .62, 630);
    const left = dogWidth / 2 + Math.max(0, width - span - dogWidth) * lane;
    const right = left + span;
    const middle = (left + right) / 2;
    const spread = (x: number) => {
      if (scene?.prop !== 'bowl') return left + x * span;
      const near = dogWidth * .41;
      if (x < .44) return left + (middle - near - left) * x / .44;
      if (x > .56) return middle + near + (right - middle - near) * (x - .56) / .44;
      return middle + near * (x - .5) / .06;
    };

    const cat = sample(scene?.cat ?? [catHome], time, spread);
    const dog = sample(scene?.dog ?? [dogHome], time, spread);
    const ground = (scene ? groundAt(time) : currentGround) - scrollY;

    // Lower feet draw later, so a pet can disappear behind another pet or the box.
    const layers = [
      { depth: cat.depth, paint: () => drawPet(ctx, cat, catSheet, ground, time, catWidth) },
      { depth: dog.depth, paint: () => drawPet(ctx, dog, dogSheet, ground, time, dogWidth) },
    ];

    if (scene?.prop === 'box') layers.push({ depth: 0, paint: () => drawBox(ctx, spread(.62), ground) });
    if (scene?.prop === 'bowl') layers.push({ depth: 8, paint: () => drawBowl(ctx, middle, ground + 3, time) });
    layers.sort((a, b) => a.depth - b.depth).forEach(({ paint }) => paint());
  }

  function choosePhoto() {
    const images = Array.from(document.querySelectorAll('main figure img, main figure video, main .author img'));
    const candidates = images.filter(image => {
      const rect = image.getBoundingClientRect();
      return rect.width >= 158 && rect.height >= 64 && rect.bottom > 122 && rect.bottom < height - 12;
    });
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function drawRest() {
    if (!ctx || !perchCtx) return;
    ctx.clearRect(0, 0, width, height);
    perchCtx.clearRect(0, 0, width, height);
    const photo = restPhoto?.getBoundingClientRect();
    if (photo && (photo.bottom < 90 || photo.bottom > height + 24)) return;

    const surface = photo ? perchCtx : ctx;
    const y = photo ? photo.bottom - 5 : currentGround - scrollY;
    const left = photo ? photo.left + photo.width * .27 : width * .27;
    const right = photo ? photo.left + photo.width * .73 : width * .73;
    const restWidth = Math.min(width < 480 ? 95 : 119, photo ? photo.width * .44 : Infinity);

    surface.save();
    surface.globalAlpha = 1;
    if (photo) {
      surface.beginPath();
      surface.rect(photo.left, photo.top, photo.width, photo.height);
      surface.clip();
    }
    drawPet(surface, { x: left, depth: 0, facing: 1, pose: 'lie', progress: 0 }, catSheet, y, 0, restWidth);
    drawPet(surface, { x: right, depth: 0, facing: -1, pose: 'lie', progress: 0 }, dogSheet, y, 0, restWidth + 5);
    surface.restore();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(devicePixelRatio, 1.5);
    canvas.width = perch.width = Math.round(width * density);
    canvas.height = perch.height = Math.round(height * density);
    ctx?.setTransform(density, 0, 0, density, 0, 0);
    perchCtx?.setTransform(density, 0, 0, density, 0, 0);
    if (!currentGround) currentGround = scrollY + height - 20;
    if (resting) drawRest();
    else draw(active, elapsed);
  }

  function schedule(delay: number) {
    if (motion.matches || document.hidden) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(play, delay);
  }

  function play() {
    if (motion.matches || document.hidden) return;
    if (resting && Date.now() < sleepUntil) {
      schedule(Math.max(0, sleepUntil - Date.now()));
      return;
    }
    if (restPhoto?.getBoundingClientRect().width) currentGround = restPhoto.getBoundingClientRect().bottom + scrollY;
    resting = false;
    restPhoto = undefined;
    perchCtx?.clearRect(0, 0, width, height);
    if (outOfView(currentGround)) {
      returnToView(currentGround);
      return;
    }
    const scene = scenes[nextScene];
    nextScene = (nextScene + 1 + Math.floor(Math.random() * (scenes.length - 1))) % scenes.length;
    begin(scene, currentGround);
  }

  function begin(scene: Scene, from: number) {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
    active = scene;
    canvas.dataset.scene = scene.name;
    startGround = from;
    destinationGround = chooseGround();
    lastStopHeight = destinationGround - scrollY;
    lane = .16 + Math.random() * .68;
    elapsed = 0;
    animationStart = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function returnToView(previousGround: number) {
    const above = previousGround < scrollY + 50;
    begin(returnScene, scrollY + (above ? 18 : height + 72));
  }

  function tick(now: number) {
    if (!active) return;
    elapsed = Math.max(0, now - animationStart) / pace;
    if (elapsed >= end) {
      currentGround = destinationGround;
      stop();
      acts++;
      if (acts % 3 === 1) {
        resting = true;
        sleepUntil = Date.now() + napLength;
        restPhoto = choosePhoto();
        canvas.dataset.scene = 'rest';
        drawRest();
        schedule(napLength);
      } else {
        schedule(6700 + Math.random() * 4900);
      }
      return;
    }
    draw(active, elapsed);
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

  function onScroll() {
    if (resting) {
      drawRest();
      return;
    }
    if (motion.matches) {
      draw();
      return;
    }
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      if (resting || motion.matches || document.hidden) return;
      const lastGround = active ? groundAt(elapsed) : currentGround;
      if (outOfView(lastGround)) returnToView(lastGround);
    }, 160);
  }

  function sync() {
    if (active) currentGround = groundAt(elapsed);
    if (resting) {
      drawRest();
      schedule(Math.max(0, sleepUntil - Date.now()));
    } else {
      stop();
      schedule(1100);
    }
  }

  resize();
  addEventListener('resize', resize, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  schedule(900);
}
