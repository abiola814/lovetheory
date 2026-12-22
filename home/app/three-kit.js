import {
  ACESFilmicToneMapping, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3,
  CubicBezierCurve3, ExtrudeGeometry, Group, Mesh, PMREMGenerator, PerspectiveCamera, Points, PointsMaterial,
  Scene, Shape, SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Shared stage: renderer, soft studio reflections, pointer easing and a render loop that the
// SceneStage component starts and stops as the canvas scrolls in and out of view.
export function createStage(canvas, { fov = 30, distance = 10, reflections = .55, build }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = .92;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, .04).texture;
  scene.environmentIntensity = reflections;
  room.dispose?.();
  pmrem.dispose();

  const camera = new PerspectiveCamera(fov, 1, .1, 80);
  camera.position.set(0, 0, distance);

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  function move(event) {
    pointer.targetX = event.clientX / window.innerWidth * 2 - 1;
    pointer.targetY = event.clientY / window.innerHeight * 2 - 1;
  }
  window.addEventListener('pointermove', move, { passive: true });

  const view = { width: 1, height: 1, pixels: 1 };
  const model = build({ scene, camera, view, pointer });
  let start = null;
  let last = -Infinity;

  function resize() {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    view.height = 2 * distance * Math.tan(fov * Math.PI / 360);
    view.width = view.height * camera.aspect;
    view.pixels = width;
    model.layout?.();
  }

  function render(time) {
    start ??= time;
    pointer.x += (pointer.targetX - pointer.x) * .05;
    pointer.y += (pointer.targetY - pointer.y) * .05;
    model.update(time, time - start);
    renderer.render(scene, camera);
  }

  return {
    resize,
    render,
    still() {
      pointer.x = pointer.y = 0;
      model.update(0, Infinity);
      renderer.render(scene, camera);
    },
    setRunning(running) {
      renderer.setAnimationLoop(running ? (time) => {
        if (time - last < 15) return;
        last = time;
        render(time);
      } : null);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      window.removeEventListener('pointermove', move);
      scene.traverse((object) => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) {
          material?.map?.dispose();
          material?.dispose();
        }
      });
      scene.environment.dispose();
      renderer.dispose();
    },
  };
}

export function place(object, view, x, y, z = 0) {
  object.position.set((x - .5) * view.width, (.5 - y) * view.height, z);
}

export function easeOutBack(value) {
  const t = Math.min(1, Math.max(0, value)) - 1;
  return 1 + 2.4 * t * t * t + 1.4 * t * t;
}

export function heartShape() {
  const shape = new Shape();
  shape.moveTo(0, -1);
  shape.bezierCurveTo(-.2, -.75, -1, -.3, -1, .25);
  shape.bezierCurveTo(-1, .65, -.75, .95, -.45, .95);
  shape.bezierCurveTo(-.2, .95, 0, .75, 0, .55);
  shape.bezierCurveTo(0, .75, .2, .95, .45, .95);
  shape.bezierCurveTo(.75, .95, 1, .65, 1, .25);
  shape.bezierCurveTo(1, -.3, .2, -.75, 0, -1);
  return shape;
}

// A puffy, bevelled heart about 2.3 units across.
export function heartGeometry({ depth = .3, bevel = .22 } = {}) {
  const geometry = new ExtrudeGeometry(heartShape(), {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .75, bevelSegments: 8, curveSegments: 32,
  });
  geometry.center();
  return geometry;
}

// A flat satin ribbon swept along a curve, twisting gently as it goes.
export function ribbonGeometry(points, { width = .26, twist = 1.2, segments = 140 } = {}) {
  const curve = new CatmullRomCurve3(points, false, 'centripetal');
  const positions = new Float32Array((segments + 1) * 6);
  const indices = [];
  const forward = new Vector3();
  const side = new Vector3();
  const depth = new Vector3(0, 0, 1);
  for (let index = 0; index <= segments; index++) {
    const u = index / segments;
    const point = curve.getPointAt(u);
    curve.getTangentAt(u, forward);
    side.crossVectors(forward, depth).normalize().applyAxisAngle(forward, Math.sin(u * Math.PI * 2) * twist);
    const taper = width * (.55 + .45 * Math.sin(Math.min(1, u * 1.15) * Math.PI * .5));
    positions.set([
      point.x + side.x * taper / 2, point.y + side.y * taper / 2, point.z + side.z * taper / 2,
      point.x - side.x * taper / 2, point.y - side.y * taper / 2, point.z - side.z * taper / 2,
    ], index * 6);
    if (index < segments) {
      const a = index * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

// Drifting gold motes. Call update(time) each frame.
export function createSparkles({ count = 60, width = 12, height = 7, depth = 3, size = .09, color = 0xd5a463 }) {
  const glow = document.createElement('canvas');
  glow.width = glow.height = 64;
  const context = glow.getContext('2d');
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(.22, '#ffffffcc');
  gradient.addColorStop(1, '#ffffff00');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  const map = new CanvasTexture(glow);
  map.colorSpace = SRGBColorSpace;

  const seeds = Array.from({ length: count }, () => [Math.random(), Math.random(), Math.random() - .5, Math.random() * 6.28]);
  const positions = new Float32Array(count * 3);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  const points = new Points(geometry, new PointsMaterial({
    color, size, map, transparent: true, opacity: .9, depthWrite: false, sizeAttenuation: true, toneMapped: false,
  }));
  const bounds = { width, height };

  return {
    points,
    resize(nextWidth, nextHeight) {
      bounds.width = nextWidth;
      bounds.height = nextHeight;
    },
    update(time) {
      seeds.forEach(([x, y, z, phase], index) => {
        const rise = (y + time * .00003 * (1 + z)) % 1;
        positions[index * 3] = (x - .5) * bounds.width + Math.sin(time * .0005 + phase) * .12;
        positions[index * 3 + 1] = (rise - .5) * bounds.height;
        positions[index * 3 + 2] = z * depth;
      });
      geometry.attributes.position.needsUpdate = true;
      points.material.opacity = .55 + Math.sin(time * .002) * .1;
    },
  };
}

// The wrapped gift: a box, a lid, a cross of ribbon and a looped bow. Roughly 1.6 units wide.
export function giftModel({ paper, lid, ribbon }) {
  const gift = new Group();
  function box(width, height, depth, material, x, y, z) {
    const mesh = new Mesh(new BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    gift.add(mesh);
  }
  box(1.48, 1.28, 1.48, paper, 0, -.17, 0);
  box(1.61, .23, 1.61, lid, 0, .54, 0);
  box(1.62, .024, .22, ribbon, 0, .663, 0);
  box(.22, .024, 1.62, ribbon, 0, .665, 0);
  for (const direction of [-1, 1]) {
    box(.22, 1.28, .024, ribbon, 0, -.17, direction * .746);
    box(.024, 1.28, .22, ribbon, direction * .746, -.17, 0);
    box(.22, .23, .023, ribbon, 0, .54, direction * .808);
    box(.023, .23, .22, ribbon, direction * .808, .54, 0);
    const bow = new CubicBezierCurve3(
      new Vector3(0, .73, 0),
      new Vector3(direction * 1.17, 1.6, -.48),
      new Vector3(direction * .92, 1.04, .45),
      new Vector3(0, .73, .025),
    );
    const tail = new CubicBezierCurve3(
      new Vector3(0, .72, 0),
      new Vector3(direction * .26, .73, .12),
      new Vector3(direction * .31, .71, .32),
      new Vector3(direction * .53, .68, .48),
    );
    gift.add(new Mesh(new TubeGeometry(bow, 24, .065, 8), ribbon));
    gift.add(new Mesh(new TubeGeometry(tail, 12, .035, 6), ribbon));
  }
  box(.24, .12, .18, ribbon, 0, .736, 0);
  return gift;
}
