import { DirectionalLight, DoubleSide, ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshPhysicalMaterial, Shape, TorusGeometry, Vector3 } from 'three';
import { createSparkles, createStage, easeOutBack, heartGeometry, ribbonGeometry } from './three-kit';

const width = 3.4;
const height = 2.2;

function roundedRectangle(w, h, radius) {
  const shape = new Shape();
  shape.moveTo(-w / 2 + radius, -h / 2);
  shape.lineTo(w / 2 - radius, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + radius);
  shape.lineTo(w / 2, h / 2 - radius);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - radius, h / 2);
  shape.lineTo(-w / 2 + radius, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - radius);
  shape.lineTo(-w / 2, -h / 2 + radius);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + radius, -h / 2);
  return shape;
}

function fold(points, material, z) {
  const shape = new Shape();
  shape.moveTo(...points[0]);
  for (const point of points.slice(1)) shape.lineTo(...point);
  const mesh = new Mesh(new ExtrudeGeometry(shape, { depth: .004, bevelEnabled: true, bevelThickness: .01, bevelSize: .012, bevelSegments: 2 }), material);
  mesh.position.z = z;
  return mesh;
}

function waxShape(radius) {
  const shape = new Shape();
  for (let step = 0; step <= 72; step++) {
    const angle = step / 72 * Math.PI * 2;
    const r = radius * (1 + Math.sin(angle * 5) * .035 + Math.sin(angle * 9 + 1) * .02);
    shape[step ? 'lineTo' : 'moveTo'](Math.cos(angle) * r, Math.sin(angle) * r);
  }
  return shape;
}

export function createEnvelopeScene(canvas) {
  return createStage(canvas, {
    fov: 30,
    distance: 11,
    build({ scene, view, pointer }) {
      scene.add(new HemisphereLight(0xfff1e2, 0x4a0d1c, 1.15));
      const key = new DirectionalLight(0xfff3e2, 2.4);
      key.position.set(-3, 5, 7);
      const warm = new DirectionalLight(0xff9f8a, 1.3);
      warm.position.set(5, -2, 3);
      scene.add(key, warm);

      const paper = (color) => new MeshPhysicalMaterial({ color, roughness: .78, sheen: .4, sheenColor: 0xffffff });
      const wax = new MeshPhysicalMaterial({ color: 0x8e0f25, roughness: .32, clearcoat: .9, clearcoatRoughness: .2 });
      const waxDeep = new MeshPhysicalMaterial({ color: 0x7e0f22, roughness: .38, clearcoat: .7 });
      const satin = (color, sheenColor) => new MeshPhysicalMaterial({ color, roughness: .42, sheen: 1, sheenRoughness: .3, sheenColor, side: DoubleSide });

      const composition = new Group();
      const envelope = new Group();
      const bodyGeometry = new ExtrudeGeometry(roundedRectangle(width, height, .08), { depth: .05, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 3 });
      bodyGeometry.center();
      envelope.add(new Mesh(bodyGeometry, paper(0xf3e2cd)));
      const left = -width / 2 + .03;
      const right = width / 2 - .03;
      const top = height / 2 - .03;
      const bottom = -height / 2 + .03;
      envelope.add(
        fold([[left, top], [left, bottom], [-.05, -.02]], paper(0xecd6bd), .046),
        fold([[right, top], [right, bottom], [.05, -.02]], paper(0xecd6bd), .046),
        fold([[left, bottom], [right, bottom], [0, .12]], paper(0xf6e9d8), .056),
        fold([[left, top], [right, top], [0, -.3]], paper(0xfbf1e3), .068),
      );

      const sealGeometry = new ExtrudeGeometry(waxShape(.4), { depth: .06, bevelEnabled: true, bevelThickness: .05, bevelSize: .045, bevelSegments: 5, curveSegments: 72 });
      sealGeometry.center();
      const seal = new Group();
      seal.add(new Mesh(sealGeometry, wax));
      const ring = new Mesh(new TorusGeometry(.29, .02, 10, 64), waxDeep);
      ring.position.z = .08;
      const crest = new Mesh(heartGeometry({ depth: .2, bevel: .18 }), waxDeep);
      crest.scale.set(.12, .12, .12);
      crest.position.z = .085;
      seal.add(ring, crest);
      seal.position.set(0, -.3, .16);
      envelope.add(seal);
      envelope.rotation.z = -.1;
      composition.add(envelope);

      const ribbons = [
        { color: 0x4f0716, sheen: 0xc8465e, width: .34, twist: 1.3, points: [[-3.6, -.5, -.7], [-2.5, -1.45, .1], [-1, -1.05, .75], [.4, -1.65, .45], [1.6, -1.15, .85], [2.4, -1.75, .3], [3.6, -1.35, -.5]] },
        { color: 0x6e0f24, sheen: 0xdc6a80, width: .24, twist: -1.6, points: [[-3.2, 1.35, -.6], [-2.45, .4, .5], [-2.95, -.45, .85], [-2.05, -1.25, .55], [-.9, -1.95, 0]] },
        { color: 0xc99a5e, sheen: 0xffe2b0, width: .1, twist: 2, points: [[1.9, 1.6, -.5], [2.7, .9, .4], [2.25, .2, .7], [3, -.4, .3], [3.7, .1, -.3]] },
      ].map(({ color, sheen, points, ...options }) => {
        const mesh = new Mesh(ribbonGeometry(points.map((point) => new Vector3(...point)), options), satin(color, sheen));
        composition.add(mesh);
        return mesh;
      });

      const heart = heartGeometry();
      const charms = [
        { color: 0xe0b273, metalness: 1, roughness: .2, at: [2.35, 1.15, .6], size: .2, phase: 0 },
        { color: 0xf6c9c4, metalness: 0, roughness: .3, at: [-2.55, 1.05, .9], size: .16, phase: 2 },
        { color: 0x7a0f27, metalness: 0, roughness: .25, at: [2.75, -.55, 1.1], size: .12, phase: 4 },
      ].map(({ color, metalness, roughness, at, size, phase }) => {
        const mesh = new Mesh(heart, new MeshPhysicalMaterial({ color, metalness, roughness, clearcoat: 1, clearcoatRoughness: .1 }));
        mesh.scale.setScalar(size);
        composition.add(mesh);
        return { mesh, at, phase };
      });

      const sparkles = createSparkles({ count: 36, size: .08, color: 0xf2cf93 });
      scene.add(composition, sparkles.points);

      let fit = 1;
      return {
        layout() {
          fit = Math.min(view.width / 6.6, view.height / 4.3);
          sparkles.resize(view.width, view.height);
        },
        update(time, elapsed) {
          sparkles.update(time);
          const arrive = easeOutBack(elapsed / 1300);
          composition.scale.setScalar(fit * (.7 + .3 * arrive));
          composition.rotation.set(
            -.12 + Math.sin(time * .0008) * .04 + pointer.y * .16,
            .22 - (1 - arrive) * 1.3 + Math.sin(time * .0005) * .1 + pointer.x * .32,
            0,
          );
          envelope.position.y = Math.sin(time * .0011) * .06;
          seal.rotation.z = Math.sin(time * .0007) * .05;
          ribbons.forEach((ribbon, index) => {
            ribbon.rotation.x = Math.sin(time * .0006 + index) * .04;
          });
          for (const { mesh, at, phase } of charms) {
            mesh.position.set(at[0] + Math.sin(time * .0007 + phase) * .1, at[1] + Math.sin(time * .0012 + phase) * .14, at[2]);
            mesh.rotation.set(.15, Math.sin(time * .0009 + phase) * .9, Math.sin(time * .0006 + phase) * .15);
          }
        },
      };
    },
  });
}
