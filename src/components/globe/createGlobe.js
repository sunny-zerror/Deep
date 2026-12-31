import {
  BufferAttribute,
  Color,
  DoubleSide,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  Vector3,
  VideoTexture,
  WebGLRenderer,
} from "three";
import { gsap } from "@/lib/gsap";
import { cardFragment, cardVertex, gridFragment, gridVertex } from "@/components/globe/shaders";

/*
 * The photo globe, in plain three.js: rows of photo cards bent onto a sphere (radius 1) that turns
 * slowly by itself. dive() flies the camera down to a low orbit where the cards are large, the
 * grid shows and the clips play; surface() flies back out. HeroGlobe.jsx is the React side.
 */

/** Rows of cards from pole to pole: [latitude in degrees, number of cards] */
const ROWS = [
  [72, 5],
  [54, 9],
  [36, 11],
  [18, 12],
  [0, 13],
  [-18, 12],
  [-36, 11],
  [-54, 9],
  [-72, 5],
];

/** Card shapes: [width in radians, width / height] */
const SHAPES = [
  [0.25, 1.5],
  [0.2, 1.35],
  [0.23, 1.5],
  [0.15, 0.8],
  [0.18, 1.1],
];

/**
 * Where the camera is and the latitude it looks at. FAR sees the whole globe (its field of view
 * follows from the size the globe has in the frames); NEAR is the close-up: the row on the equator
 * large in front, the next row behind it, the horizon just under the header.
 */
const FAR = { distance: 3, latitude: 0, aim: 0 };
const NEAR = {
  landscape: { distance: 1.5, latitude: -4.7, aim: 4.9, fov: 46 },
  portrait: { distance: 1.5, latitude: -4.7, aim: 4.5, fov: 64 },
};

/**
 * Radius of the whole globe per layout of the hero, in pixels. The last term keeps it clear of the
 * text: above and below it when stacked, on both sides when beside.
 */
const RADIUS = {
  phone: (width, height, rem) => Math.min(width * 0.43, height * 0.24, height / 2 - rem * 12.75),
  stacked: (width, height, rem) => Math.min(width * 0.4, height * 0.27, height / 2 - rem * 15),
  sideways: (width, height, rem) => Math.min(height * 0.36, width / 2 - rem * 19),
  beside: (width, height, rem) => Math.min(height * 0.348, width * 0.222, width / 2 - rem * 23.5),
};

/** How far below the middle of the screen it sits, in screen heights */
const DROP = { phone: 0.008, stacked: 0.012, sideways: 0.05, beside: 0.03 };

/** The same conditions as the `beside` and `stacked` variants in globals.css */
function heroLayout() {
  const is = (query) => window.matchMedia(query).matches;
  if (is("(width < 37.5rem)")) return "phone";
  if (is("(orientation: portrait)")) return "stacked";
  return is("(width < 64rem)") ? "sideways" : "beside";
}

const SPIN = { far: 0.075, near: 0.012 }; // radians per second
const MAX_TILT = { far: 0.35, near: 0.6 };

const rad = MathUtils.degToRad;

/** Always the same "random" numbers, so the globe looks the same on every visit */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** A plane laid onto the sphere around (latitude, longitude), its photo cropped to fill it */
function cardGeometry({ latitude, longitude, width, height, delay }) {
  const geometry = new PlaneGeometry(width, height, 10, 8);
  const { position, uv } = geometry.attributes;
  const count = position.count;

  const center = new Vector3().setFromSphericalCoords(1, Math.PI / 2 - latitude, longitude);
  const east = new Vector3(0, 1, 0).cross(center).normalize();
  const north = center.clone().cross(east);

  const local = new Float32Array(count * 2);
  const centers = new Float32Array(count * 3);
  const half = new Float32Array(count * 2);
  const delays = new Float32Array(count);
  const point = new Vector3();

  const aspect = width / height;
  const crop = { x: Math.min(1, aspect / 1.5), y: Math.min(1, 1.5 / aspect) };

  for (let i = 0; i < count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    point.copy(center).addScaledVector(east, Math.tan(x)).addScaledVector(north, Math.tan(y)).normalize();
    position.setXYZ(i, point.x, point.y, point.z);
    uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * crop.x, 0.5 + (uv.getY(i) - 0.5) * crop.y);
    local.set([x, y], i * 2);
    centers.set([center.x, center.y, center.z], i * 3);
    half.set([width / 2, height / 2], i * 2);
    delays[i] = delay;
  }

  geometry.setAttribute("aLocal", new BufferAttribute(local, 2));
  geometry.setAttribute("aCenter", new BufferAttribute(centers, 3));
  geometry.setAttribute("aHalf", new BufferAttribute(half, 2));
  geometry.setAttribute("aDelay", new BufferAttribute(delays, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

/** Every card on the globe. The clips go on the equator, the row the close-up looks at. */
function layoutCards(photos, clips) {
  const random = seeded(77);
  const cards = [];
  let photo = 0;
  let clip = 0;

  ROWS.forEach(([latitude, count], row) => {
    const offset = row % 2 ? 0.5 : 0;
    for (let i = 0; i < count; i++) {
      const isClip = latitude === 0 && i % 2 === 0 && i < 12;
      const [width, aspect] = SHAPES[latitude === 0 ? 0 : Math.floor(random() * SHAPES.length)];
      cards.push({
        name: isClip ? clips[clip++ % clips.length] : photos[photo++ % photos.length],
        isClip,
        latitude: rad(latitude + (random() - 0.5) * 5),
        longitude: ((i + offset + (random() - 0.5) * 0.3) / count) * Math.PI * 2,
        width,
        height: width / aspect,
        delay: random(),
      });
    }
  });

  return cards;
}

export function createGlobe(canvas, { photos, clips, still = false }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(new Color(0x000000), 0);

  const scene = new Scene();
  const globe = new Group();
  scene.add(globe);
  const camera = new PerspectiveCamera(50, 1, 0.05, 10);

  const shared = {
    uOpen: { value: still ? 1 : 0 },
    uDive: { value: 0 },
    uRadius: { value: 0.016 },
    uTime: { value: 0 },
  };
  const uLine = { value: 2 };

  // ---------- Photos ----------
  const materials = new Map();
  const images = new Map();
  let disposed = false;

  const material = (name) => {
    if (!materials.has(name)) {
      const map = new Texture();
      map.generateMipmaps = true;
      map.minFilter = LinearMipmapLinearFilter;
      map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      materials.set(
        name,
        new ShaderMaterial({
          vertexShader: cardVertex,
          fragmentShader: cardFragment,
          uniforms: { ...shared, uMap: { value: map }, uLoaded: { value: 0 } },
          transparent: true,
          side: DoubleSide,
        }),
      );
      images.set(name, map);
    }
    return materials.get(name);
  };

  /**
   * Loads a size of every photo. Until its first one is in, a card is a skeleton (see cardFragment);
   * a photo that fails keeps the size it had.
   */
  const loadPhotos = (suffix) => {
    images.forEach(async (map, name) => {
      const image = new Image();
      image.src = `/images/home/globe/${name}${suffix}.webp`;
      try {
        await image.decode();
      } catch {
        return;
      }
      if (disposed) return;
      map.dispose(); // the size changes, so the GPU copy has to be made again
      map.image = image;
      map.needsUpdate = true;
      gsap.to(materials.get(name).uniforms.uLoaded, { value: 1, duration: still ? 0 : 0.6 });
    });
  };

  const cards = layoutCards(photos, clips);
  cards.forEach((card) => {
    globe.add(new Mesh(cardGeometry(card), material(card.name)));
  });

  const grid = new Mesh(
    new SphereGeometry(0.992, 180, 90),
    new ShaderMaterial({
      vertexShader: gridVertex,
      fragmentShader: gridFragment,
      uniforms: { uDive: shared.uDive, uLine },
      transparent: true,
      depthWrite: false,
    }),
  );
  grid.renderOrder = -1;
  grid.visible = false;
  globe.add(grid);

  // ---------- Clips: only fetched on the first dive ----------
  const films = new Map();

  const playClips = () => {
    if (still) return;
    clips.forEach((name) => {
      if (!materials.has(name)) return;
      if (!films.has(name)) {
        const video = Object.assign(document.createElement("video"), {
          src: `/videos/home/${name}.mp4`,
          muted: true,
          loop: true,
          playsInline: true,
          preload: "auto",
        });
        const map = new VideoTexture(video);
        map.minFilter = LinearFilter;
        films.set(name, { video, map });
        video.addEventListener("playing", () => (materials.get(name).uniforms.uMap.value = map), { once: true });
      }
      films
        .get(name)
        .video.play()
        .catch(() => {}); // autoplay refused: the photo stays
    });
  };
  const pauseClips = () => films.forEach(({ video }) => video.pause());

  // ---------- Camera ----------
  const view = { width: 1, height: 1, rem: 16, layout: "phone" };
  const state = { dive: 0 };
  const position = new Vector3();
  const target = new Vector3();

  const placeCamera = () => {
    const t = state.dive;
    const { width, height } = view;
    const portrait = width < height;

    // Whole globe: its radius on screen comes from the frames, and the field of view follows
    const radius = RADIUS[view.layout](width, height, view.rem);
    const farFov = 2 * MathUtils.radToDeg(Math.atan(height / 2 / (radius * Math.sqrt(FAR.distance ** 2 - 1))));
    const near = portrait ? NEAR.portrait : NEAR.landscape;
    camera.fov = MathUtils.lerp(farFov, near.fov, t);
    camera.aspect = width / height;

    const orbit = (distance, latitude, out) => {
      const a = rad(latitude);
      return out.set(0, Math.sin(a) * distance, Math.cos(a) * distance);
    };
    orbit(MathUtils.lerp(FAR.distance, near.distance, t), MathUtils.lerp(FAR.latitude, near.latitude, t), position);
    orbit(t, MathUtils.lerp(FAR.aim, near.aim, t), target);
    camera.position.copy(position);
    camera.lookAt(target);

    // The globe sits a little below the middle of the screen
    camera.setViewOffset(width, height, 0, -height * DROP[view.layout] * (1 - t), width, height);
  };

  const resize = () => {
    view.width = canvas.clientWidth || 1;
    view.height = canvas.clientHeight || 1;
    view.layout = heroLayout();
    view.rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const ratio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(view.width, view.height, false);
    uLine.value = ratio * 1.1;
    render();
  };

  // ---------- Motion ----------
  const turn = { y: 0, x: 0, velocity: 0, tilt: 0.06 };
  const boost = { value: still ? 0 : 1.4 }; // extra spin while the globe opens

  function render() {
    placeCamera();
    globe.rotation.set(turn.x, turn.y, 0);
    grid.visible = state.dive > 0.2;
    shared.uDive.value = state.dive;
    shared.uRadius.value = MathUtils.lerp(0.012, 0.02, state.dive);
    renderer.render(scene, camera);
  }

  const tick = (_time, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    if (!still) shared.uTime.value += dt;
    const spin = still ? 0 : MathUtils.lerp(SPIN.far, SPIN.near, state.dive) + boost.value;
    turn.velocity *= Math.exp(-3.2 * dt);
    turn.y += (spin + turn.velocity) * dt;
    turn.x = MathUtils.damp(turn.x, turn.tilt, 6, dt);
    render();
  };

  let running = false;
  const setRunning = (next) => {
    if (next === running || disposed) return;
    running = next;
    if (running) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
    if (!running) pauseClips();
    else if (state.dive > 0.5) playClips();
  };

  /** Turns the nearest clip to the front, so the close-up always opens on someone */
  const faceClip = (duration) => {
    const full = Math.PI * 2;
    const [offset] = cards
      .filter((card) => card.isClip)
      .map((card) => gsap.utils.wrap(-Math.PI, Math.PI, (-card.longitude - turn.y) % full))
      .sort((a, b) => Math.abs(a) - Math.abs(b));
    let done = 0;
    return gsap.to(
      { value: 0 },
      {
        value: offset,
        duration,
        ease: "power2.inOut",
        onUpdate() {
          const { value } = this.targets()[0];
          turn.y += value - done; // added to the spin and dragging, not instead of them
          done = value;
        },
      },
    );
  };

  let flight;
  let facing;
  let sharp = false;
  const fly = (dive) => {
    flight?.kill();
    facing?.kill();
    if (dive) {
      turn.velocity = 0;
      facing = faceClip(still ? 0 : 1.8);
      if (!sharp) {
        sharp = true;
        loadPhotos("");
      }
      playClips();
    }
    turn.tilt = dive ? 0 : 0.06;
    flight = gsap.to(state, {
      dive: dive ? 1 : 0,
      duration: still ? 0 : 2,
      ease: "expo.inOut",
      onComplete: () => !dive && pauseClips(),
    });
  };

  return {
    /** Shows the globe once `cue` (a promise) has resolved, with the photos that are in by then */
    async open(cue) {
      loadPhotos("-sm");
      await cue;
      if (disposed) return;
      gsap.to(shared.uOpen, { value: 1, duration: still ? 0 : 2.4, ease: "power2.out" });
      gsap.to(boost, { value: 0, duration: 2.6, ease: "power3.out" });
    },
    dive: () => fly(true),
    surface: () => fly(false),
    /** Drag by pixels: sideways turns the globe, up and down tilts it */
    drag(dx, dy, seconds) {
      const near = state.dive > 0.5;
      const perPixel = (near ? 0.55 : 1.6) / Math.min(view.width, view.height);
      turn.y += dx * perPixel;
      turn.velocity = MathUtils.clamp((dx * perPixel) / Math.max(seconds, 0.008), -4, 4);
      const limit = near ? MAX_TILT.near : MAX_TILT.far;
      turn.tilt = MathUtils.clamp(turn.tilt + dy * perPixel, -limit, limit);
    },
    resize,
    setRunning,
    destroy() {
      setRunning(false);
      disposed = true;
      flight?.kill();
      facing?.kill();
      gsap.killTweensOf([shared.uOpen, boost, ...[...materials.values()].map((item) => item.uniforms.uLoaded)]);
      films.forEach(({ video, map }) => {
        video.pause();
        video.removeAttribute("src");
        map.dispose();
      });
      images.forEach((map) => map.dispose());
      materials.forEach((item) => item.dispose());
      globe.children.forEach((mesh) => mesh.geometry.dispose());
      grid.material.dispose();
      renderer.dispose();
    },
  };
}
