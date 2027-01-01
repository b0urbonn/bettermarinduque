import {
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShadowMaterial,
  Shape,
  ShapeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';

export interface IslandTown {
  slug: string;
  name: string;
  path: string;
  label: readonly [number, number];
}

const TILT = -0.72;
const HEIGHT = 13;
const LIFTED = 2.5;
const HOVERED = 1.5;

/** Map units run 0–440 with y down; the scene is centred with y up. */
const toShapes = (path: string) =>
  path
    .split('Z')
    .filter(Boolean)
    .map(
      ring =>
        new Shape(
          ring
            .slice(1)
            .split('L')
            .map(pair => {
              const [x, y] = pair.split(',').map(Number);
              return new Vector2(x - 220, 220 - y);
            })
        )
    );

/**
 * A 3D map of the towns. It draws only while something is moving, so it costs
 * nothing at rest. Throws if WebGL is unavailable.
 */
export function createIslandScene(
  host: HTMLElement,
  towns: IslandTown[],
  selectedSlug: string,
  onSelect: (slug: string) => void
) {
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) =>
    new Color(css.getPropertyValue(`--color-${name}`).trim());
  const land = token('land');
  const gold = token('accent-300');
  const hoverColor = token('land-light');
  const shallow = token('primary-400');

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.className = 'absolute inset-0 size-full cursor-grab touch-pan-y';
  host.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 10, 4000);
  const island = new Group();
  island.rotation.x = TILT;
  scene.add(island, new HemisphereLight('#ffffff', '#8fb3c0', 2));

  const sun = new DirectionalLight('#fff1d6', 2.6);
  sun.position.set(-260, 300, 420);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0008;
  Object.assign(sun.shadow.camera, {
    left: -300,
    right: 300,
    top: 300,
    bottom: -300,
    near: 10,
    far: 1200,
  });
  scene.add(sun);

  const sea = new Mesh(
    new PlaneGeometry(1200, 1200),
    new ShadowMaterial({ opacity: 0.35 })
  );
  sea.receiveShadow = true;
  island.add(sea);

  // Shallow water: wider outlines of the island, spreading out as it rises.
  const shelves = [1.07, 1.16, 1.27].map((size, index) => {
    const shelf = new Mesh(
      new ShapeGeometry(towns.flatMap(town => toShapes(town.path))),
      new MeshBasicMaterial({
        color: shallow,
        transparent: true,
        opacity: 0.34 - index * 0.09,
        depthWrite: false,
      })
    );
    shelf.position.z = -1 - index;
    island.add(shelf);
    return { shelf, size };
  });

  const labels = document.createElement('div');
  labels.className = 'pointer-events-none absolute inset-0 overflow-hidden';
  labels.setAttribute('aria-hidden', 'true');
  host.append(labels);

  const pieces = towns.map(town => {
    const top = new MeshStandardMaterial({ color: land, roughness: 0.85 });
    const side = new MeshStandardMaterial({
      color: land.clone().multiplyScalar(0.62),
      roughness: 1,
    });
    const mesh = new Mesh(
      new ExtrudeGeometry(toShapes(town.path), {
        depth: HEIGHT,
        bevelThickness: 1.6,
        bevelSize: 1.6,
        bevelOffset: -1.6,
        bevelSegments: 2,
      }),
      [top, side]
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.slug = town.slug;
    mesh.scale.z = 0.01;
    island.add(mesh);

    const label = document.createElement('span');
    label.textContent = town.name;
    label.className =
      'absolute top-0 left-0 font-bold whitespace-nowrap text-primary-950';
    labels.append(label);
    return { town, mesh, top, side, label };
  });

  let selected = selectedSlug;
  let hovered: string | null = null;
  let risen = false;
  let riseAt = 0;
  let yaw = 0;
  let lean = 0;
  let drag: { x: number; moved: number } | null = null;
  let frame = 0;
  let last = 0;
  const anchor = new Vector3();

  const draw = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    let moving = false;
    const ease = (from: number, to: number, speed = 7) => {
      const value = MathUtils.damp(from, to, speed, delta);
      if (Math.abs(value - to) < 0.0008) return to;
      moving = true;
      return value;
    };

    island.rotation.z = ease(island.rotation.z, yaw);
    island.rotation.x = ease(island.rotation.x, TILT + lean);

    for (const { shelf, size } of shelves) {
      const scale = ease(shelf.scale.x, risen ? size : 0.9, 2.4);
      shelf.scale.set(scale, scale, 1);
    }

    pieces.forEach(({ town, mesh, top, side, label }, index) => {
      const isSelected = town.slug === selected;
      const isHovered = town.slug === hovered;
      const up = risen && now >= riseAt + index * 110;
      if (risen && !up) moving = true;
      const height = !up ? 0.01 : isSelected ? LIFTED : isHovered ? HOVERED : 1;
      mesh.scale.z = ease(mesh.scale.z, height, 5.5);

      const color = isSelected ? gold : isHovered ? hoverColor : land;
      const amount = 1 - Math.exp(-9 * delta);
      top.color.lerp(color, amount);
      side.color.copy(top.color).multiplyScalar(0.62);
      if (Math.abs(top.color.b - color.b) > 0.004) moving = true;

      anchor.set(
        town.label[0] - 220,
        220 - town.label[1],
        (HEIGHT + 2) * mesh.scale.z
      );
      island.updateMatrixWorld();
      island.localToWorld(anchor).project(camera);
      const x = ((anchor.x + 1) / 2) * host.clientWidth;
      const y = ((1 - anchor.y) / 2) * host.clientHeight;
      label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      label.style.opacity = String(Math.min(1, mesh.scale.z));
    });

    renderer.render(scene, camera);
    frame = moving ? requestAnimationFrame(draw) : 0;
  };

  const invalidate = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(0, -12, 850 / Math.min(1, camera.aspect));
    camera.lookAt(0, -12, 0);
    camera.updateProjectionMatrix();
    invalidate();
  };

  const raycaster = new Raycaster();
  const townAt = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    raycaster.setFromCamera(
      new Vector2(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        1 - ((event.clientY - box.top) / box.height) * 2
      ),
      camera
    );
    const [hit] = raycaster.intersectObjects(pieces.map(({ mesh }) => mesh));
    return (hit?.object.userData.slug as string | undefined) ?? null;
  };

  const onMove = (event: PointerEvent) => {
    if (drag) {
      const change = event.clientX - drag.x;
      drag.moved = Math.max(drag.moved, Math.abs(change));
      yaw = MathUtils.clamp(change * 0.005, -0.7, 0.7);
    } else if (event.pointerType === 'mouse') {
      const box = canvas.getBoundingClientRect();
      yaw = ((event.clientX - box.left) / box.width - 0.5) * 0.14;
      lean = ((event.clientY - box.top) / box.height - 0.5) * 0.1;
      hovered = townAt(event);
      canvas.style.cursor = hovered ? 'pointer' : '';
    }
    invalidate();
  };
  const onDown = (event: PointerEvent) => {
    drag = { x: event.clientX, moved: 0 };
    canvas.setPointerCapture(event.pointerId);
  };
  // The island turns back to north once it is let go.
  const onUp = (event: PointerEvent) => {
    const town = drag && drag.moved < 6 ? townAt(event) : null;
    drag = null;
    yaw = 0;
    if (town) onSelect(town);
    invalidate();
  };
  const onLeave = () => {
    if (drag) return;
    hovered = null;
    yaw = 0;
    lean = 0;
    invalidate();
  };
  const onCancel = () => {
    drag = null;
    onLeave();
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointercancel', onCancel);

  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const views = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      risen = true;
      riseAt = performance.now();
      views.disconnect();
      invalidate();
    },
    { threshold: 0.35 }
  );
  views.observe(host);
  resize();

  return {
    select(slug: string) {
      selected = slug;
      invalidate();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      island.traverse(object => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        for (const material of [object.material].flat()) material.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      labels.remove();
    },
  };
}
