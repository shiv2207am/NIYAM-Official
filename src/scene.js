import { initFruits } from './fruits.js';
import { initPhone } from './smartphone.js';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function initScene() {

  const container = document.querySelector('#hero-3d');
  const canvas = document.querySelector('#niyam-scene');

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35, 1, 0.1, 100
  );

  camera.position.set(2.8, 3.8, 11.8);
  camera.lookAt(0, 2.55, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      window.innerWidth <= 900 ? 1.5 : 1.75
    )
  );

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // Premium studio environment

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);

  scene.environment = environment.texture;
  scene.environmentIntensity = 0.95;

  room.dispose();
  pmrem.dispose();

  scene.add(
    new THREE.HemisphereLight(
      0xfff7ed, 0x26345c, 0.75
    )
  );

  // Warm studio key light

  const key = new THREE.DirectionalLight(0xfff3df, 1.85);

  key.position.set(-3, 8, 6);
  key.castShadow = true;

  key.shadow.mapSize.set(2048, 2048);

  key.shadow.camera.left = -5;
  key.shadow.camera.right = 5;
  key.shadow.camera.top = 5;
  key.shadow.camera.bottom = -5;

  key.shadow.normalBias = 0.02;
  key.shadow.bias = -0.0002;

  scene.add(key);

  // Royal blue rim light

  const blue = new THREE.DirectionalLight(0x7697ff, 1.05);

  blue.position.set(-6, 3, -2);
  scene.add(blue);

  // Sunset orange rim light

  const orange = new THREE.DirectionalLight(0xffa45c, 1.10);

  orange.position.set(6, 3, -3);
  scene.add(orange);

  // Original travertine stone texture

  const textureLoader = new THREE.TextureLoader();

  const texturePath =
    import.meta.env.BASE_URL + 'assets/textures/stone.jpg';

  const stoneTexture = textureLoader.load(
    texturePath,
    () => resize()
  );

  stoneTexture.colorSpace = THREE.SRGBColorSpace;

  stoneTexture.anisotropy = Math.min(
    renderer.capabilities.getMaxAnisotropy(), 8
  );

  const bumpTexture = textureLoader.load(
    texturePath,
    () => resize()
  );

  bumpTexture.colorSpace = THREE.NoColorSpace;

  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0xf3eee4,
    map: stoneTexture,
    bumpMap: bumpTexture,
    bumpScale: 0.014,
    roughness: 0.48,
    metalness: 0
  });

  // Rounded circular podium

  const profile = [
    [0, 0],
    [2.26, 0],
    [2.30, 0.008],
    [2.33, 0.025],
    [2.35, 0.05],
    [2.35, 0.25],
    [2.34, 0.28],
    [2.32, 0.30],
    [2.29, 0.315],
    [2.25, 0.32],
    [0, 0.32]
  ];

  const geometry = new THREE.LatheGeometry(
    profile.map(p => new THREE.Vector2(...p)),
    128
  );

  const positions = geometry.attributes.position;
  const uv = geometry.attributes.uv;

  for (let i = 0; i < positions.count; i++) {

    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);

    if (y >= 0.315) {

      uv.setXY(
        i,
        0.5 + x / 4.7,
        0.5 + z / 4.7
      );

    } else {

      uv.setXY(
        i,
        uv.getX(i) * 3,
        y / 4.7
      );
    }
  }

  uv.needsUpdate = true;

  stoneTexture.wrapS = THREE.RepeatWrapping;
  bumpTexture.wrapS = THREE.RepeatWrapping;

  const platform = new THREE.Mesh(
    geometry,
    stoneMaterial
  );

  platform.castShadow = true;
  platform.receiveShadow = true;

  scene.add(platform);

  // Soft grounding shadow

  const shadowCanvas = document.createElement('canvas');

  shadowCanvas.width = 512;
  shadowCanvas.height = 512;

  const ctx = shadowCanvas.getContext('2d');

  const gradient = ctx.createRadialGradient(
    256, 256, 70,
    256, 256, 256
  );

  gradient.addColorStop(0, 'rgba(0,0,0,0.88)');
  gradient.addColorStop(0.55, 'rgba(0,0,0,0.68)');
  gradient.addColorStop(0.8, 'rgba(0,0,0,0.12)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.3, 6.3),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(shadowCanvas),
      transparent: true,
      depthWrite: false
    })
  );

  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.008;

  scene.add(shadow);

  // Responsive camera framing

  function resize() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    const mobile = window.innerWidth <= 900;

    camera.fov = Math.max(
      mobile ? 37 : 35,
      THREE.MathUtils.radToDeg(
        2 * Math.atan(
          Math.tan(THREE.MathUtils.degToRad(35 / 2)) /
          Math.min(camera.aspect, 1)
        )
      )
    );

    if (mobile) {

      camera.position.set(2.2, 3.4, 10.8);
      camera.lookAt(0, 2.15, 0);

    } else {

      camera.position.set(2.8, 3.8, 11.8);
      camera.lookAt(0, 2.55, 0);
    }

    camera.updateProjectionMatrix();

    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio || 1,
        window.innerWidth <= 900 ? 1.5 : 1.75
      )
    );

    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(container);

  resize();

  initPhone(scene, 0.32).catch(console.error);

let updateFruits = () => {};

initFruits(scene)
  .then(update => {
    updateFruits = update;
  })
  .catch(console.error);

// NIYAM PERFORMANCE V8

let heroVisible = true;

const visibilityObserver = new IntersectionObserver(
  entries => {
    heroVisible = entries[0].isIntersecting;
  },
  { rootMargin: '100px' }
);

visibilityObserver.observe(container);

renderer.setAnimationLoop(() => {

  if (document.hidden || !heroVisible) return;

  updateFruits();
  renderer.render(scene, camera);

});
return {
    scene,
    camera,
    renderer,
    platform,
    platformTop: 0.32
  };
}











