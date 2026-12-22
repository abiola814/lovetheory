import { DirectionalLight, Group, HemisphereLight, Mesh, MeshPhysicalMaterial } from 'three';
import { createSparkles, createStage, easeOutBack, giftModel, heartGeometry, place } from './three-kit';

// Positions are fractions of the canvas, chosen to frame the couple rather than cover them.
// `wide` spans the whole hero beside the copy; `compact` covers only the photo on phones.
const pieces = [
  { model: 'heart', finish: 'wine', wide: [.925, .23, .2], compact: [.1, .42, .13], spin: .55 },
  { model: 'heart', finish: 'rose', wide: [.5, .83, .13], compact: [.91, .34, .1], spin: -.7 },
  { model: 'heart', finish: 'blush', wide: [.47, .14, .08], compact: [.27, .9, .065], spin: 1 },
  { model: 'heart', finish: 'gold', wide: [.63, .92, .06], compact: [.66, .76, .05], spin: -1.3 },
  { model: 'heart', finish: 'wine', wide: [.04, .93, .06], compact: [.95, .6, .05], spin: .9 },
  { model: 'gift', wide: [.88, .79, .2], compact: [.86, .83, .15] },
];

export function createHeroScene(canvas) {
  const compactQuery = window.matchMedia('(max-width: 42rem)');

  return createStage(canvas, {
    fov: 28,
    distance: 12,
    build({ scene, view, pointer }) {
      scene.add(new HemisphereLight(0xfff3e4, 0x4a1420, .9));
      const key = new DirectionalLight(0xfff0dc, 2.6);
      key.position.set(-4, 6, 6);
      const rim = new DirectionalLight(0xffb4a0, 1.6);
      rim.position.set(5, 1, -4);
      scene.add(key, rim);

      const finishes = {
        wine: new MeshPhysicalMaterial({ color: 0x6d0b21, roughness: .22, clearcoat: 1, clearcoatRoughness: .06, sheen: .25, sheenColor: 0xd8566d }),
        rose: new MeshPhysicalMaterial({ color: 0xe9ab8c, metalness: .92, roughness: .24, clearcoat: .6 }),
        blush: new MeshPhysicalMaterial({ color: 0xeeb2ae, roughness: .32, clearcoat: 1, clearcoatRoughness: .15 }),
        gold: new MeshPhysicalMaterial({ color: 0xe0b273, metalness: 1, roughness: .2 }),
      };
      const heart = heartGeometry();
      const gift = giftModel({
        paper: new MeshPhysicalMaterial({ color: 0x570b1d, roughness: .45, clearcoat: .5, clearcoatRoughness: .3 }),
        lid: new MeshPhysicalMaterial({ color: 0x701428, roughness: .38, clearcoat: .7, clearcoatRoughness: .2 }),
        ribbon: new MeshPhysicalMaterial({ color: 0xe8c48e, metalness: .75, roughness: .28 }),
      });

      const sparkles = createSparkles({ count: 46, size: .1, color: 0xc99052 });
      scene.add(sparkles.points);

      const items = pieces.map((piece, index) => {
        const object = piece.model === 'gift' ? gift : new Mesh(heart, finishes[piece.finish]);
        const holder = new Group();
        holder.add(object);
        scene.add(holder);
        return { ...piece, object, holder, phase: index * 1.7, depth: .4 + (index % 3) * .35, base: { x: 0, y: 0, scale: 1 } };
      });

      return {
        layout() {
          const compact = compactQuery.matches;
          sparkles.resize(view.width, view.height);
          for (const item of items) {
            const [x, y, size] = compact ? item.compact : item.wide;
            place(item.holder, view, x, y);
            item.base.x = item.holder.position.x;
            item.base.y = item.holder.position.y;
            item.base.scale = size * view.height / (item.model === 'gift' ? 1.9 : 2.3);
          }
        },
        update(time, elapsed) {
          sparkles.update(time);
          for (const [index, item] of items.entries()) {
            const grow = easeOutBack((elapsed - 180 - index * 130) / 950);
            const bob = Math.sin(time * .0011 + item.phase) * view.height * .018;
            item.holder.position.x = item.base.x + pointer.x * item.depth * .18;
            item.holder.position.y = item.base.y + bob - pointer.y * item.depth * .12;
            item.holder.scale.setScalar(item.base.scale * grow);
            if (item.model === 'gift') {
              item.object.rotation.set(.32 + pointer.y * .12, -.55 + Math.sin(time / 1500) * .35 + pointer.x * .3, -.08 + Math.sin(time / 1800) * .05);
            } else {
              item.object.rotation.set(
                .12 + Math.sin(time * .0007 + item.phase) * .14 + pointer.y * .25,
                Math.sin(time * .0005 * Math.abs(item.spin) + item.phase) * .75 * Math.sign(item.spin) + pointer.x * .35,
                Math.sin(time * .0004 + item.phase) * .12 - .1 * Math.sign(item.spin),
              );
            }
          }
        },
      };
    },
  });
}
