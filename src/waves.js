import * as THREE from 'three';
import { gsap } from 'gsap';

// NIYAM REALISTIC SILK V10

export function initWaves() {

  const canvas = document.createElement('canvas');
  canvas.id = 'silk-background';
  document.body.prepend(canvas);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    42, innerWidth / innerHeight, 0.1, 200
  );

  camera.position.set(0, 0, 25);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setClearColor(0x101c34, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  scene.add(new THREE.AmbientLight(0xffffff, 0.48));

  const key = new THREE.DirectionalLight(0xe5efff, 2.4);
  key.position.set(-5, 9, 8);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xffd4ad, 1.1);
  rim.position.set(7, -3, 4);
  scene.add(rim);

  const fabrics = new THREE.Group();
  scene.add(fabrics);

  const sheets = [];

  function createSilk(color, width, offset, depth, phase) {

    const geometry = new THREE.PlaneGeometry(
      2, 2, 160, 40
    );

    geometry.attributes.position.setUsage(
      THREE.DynamicDrawUsage
    );

    const material = new THREE.MeshPhysicalMaterial({
      color,
      side: THREE.DoubleSide,
      metalness: 0,
      roughness: 0.38,
      sheen: 1,
      sheenColor: new THREE.Color(color),
      sheenRoughness: 0.42,
      clearcoat: 0
    });

    const mesh = new THREE.Mesh(geometry, material);

    mesh.frustumCulled = false;
    fabrics.add(mesh);

    sheets.push({
      mesh,
      width,
      offset,
      depth,
      phase,
      base: new Float32Array(
        geometry.attributes.position.array
      )
    });
  }

  createSilk(0x4169e1, 7.4, -2.8, -1.6, 0);
  createSilk(0xff7a00, 4.6, -5.0, 0.5, 1.4);

  const pointer = { x: 0, y: 0 };

  const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  window.addEventListener('pointermove', e => {

    if (reduced) return;

    gsap.to(pointer, {
      x: (e.clientX / innerWidth - 0.5) * 0.35,
      y: (e.clientY / innerHeight - 0.5) * 0.25,
      duration: 2,
      ease: 'power3.out',
      overwrite: true
    });
  });

  let halfWidth = 30;
  let lastFrame = -Infinity;
  let dirty = true;

  const start = performance.now();

  function resize() {

    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();

    halfWidth =
      Math.tan(THREE.MathUtils.degToRad(21))
      * 25 * camera.aspect * 1.9 + 5;

    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio || 1,
        innerWidth <= 600 ? 1.25 : 1.75
      )
    );

    renderer.setSize(innerWidth, innerHeight);

    dirty = true;
  }

  function animate(now) {

    requestAnimationFrame(animate);

    if (document.hidden) return;
    if (reduced && !dirty) return;

    const mobile = innerWidth <= 600;
    const interval = 1000 / (mobile ? 30 : 60);

    const elapsed = now - lastFrame;

    if (!dirty && elapsed < interval - 0.5) return;

    lastFrame = Number.isFinite(elapsed)
      ? now - elapsed % interval
      : now;

    dirty = false;

    const t = reduced ? 0 : (now-start)*0.00024;

    for (const sheet of sheets) {

      const geo = sheet.mesh.geometry;
      const pos = geo.attributes.position;

      for (let i=0; i<pos.count; i++) {

        const u = sheet.base[i*3];
        const v = sheet.base[i*3+1];

        const x = u * halfWidth;
        const phase = sheet.phase;

        const width = sheet.width * (
          0.82 + 0.18*Math.cos(x*0.12+phase)
        );

        const sweep =
          (mobile ? 3.8 : 5.8)
          * Math.tanh(x*0.065);

        const flow =
          Math.sin(x*0.15+t+phase)*1.25;

        const twist =
          Math.sin(x*0.10+t+phase)*0.65;

        const fold =
          Math.sin(v*5.2+x*0.16+t+phase)*0.85
          + Math.cos(v*9.5-x*0.09+t)*0.22;

        const drape =
          Math.cos(v*2.2+x*0.12+phase)*0.55;

        const y =
          sheet.offset + sweep + flow
          + v*width*0.5*Math.cos(twist)
          + fold*0.35;

        const z =
          sheet.depth
          + v*width*0.5*Math.sin(twist)
          + fold + drape
          + Math.sin(x*0.11+t)*0.65;

        pos.setXYZ(i,x,y,z);
      }

      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }

    fabrics.position.x = pointer.x;

    fabrics.position.y =
      pointer.y - (mobile ? 3.4 : 1.1);

    renderer.render(scene,camera);
  }

  window.addEventListener('resize', resize);

  resize();
  requestAnimationFrame(animate);
}
