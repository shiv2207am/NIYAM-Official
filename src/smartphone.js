import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gsap } from 'gsap';

export async function initPhone(scene, platformTop = 0.82) {

  const base = import.meta.env.BASE_URL;

  const gltf = await new GLTFLoader().loadAsync(
    base + 'assets/models/phone.glb'
  );

  const model = gltf.scene;
  const group = new THREE.Group();

  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1950;

  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  // NIYAM HERO V3
  texture.anisotropy = 4;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const loadImage = path => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Missing image: ' + path));
    img.src = base + path;
  });

  const [splash, home] = await Promise.all([
    loadImage('assets/screens/splash.png'),
    loadImage('assets/screens/home.png')
  ]);

  const state = { light: 0, mix: 0, zoom: 1.12 };

  function drawImage(img, zoom = 1) {
    const scale = Math.min(
      canvas.width / img.width,
      canvas.height / img.height
    );

    const w = img.width * scale * zoom;
    const h = img.height * scale * zoom;

    ctx.drawImage(img, (canvas.width-w)/2, (canvas.height-h)/2, w, h);
  }


  // NIYAM SMART SCROLL

  const [scrollContent, scrollStatus, scrollNav] =
    await Promise.all([
      loadImage('assets/screens/scroll-content.png'),
      loadImage('assets/screens/scroll-status.png'),
      loadImage('assets/screens/scroll-nav.png')
    ]);

  const scrollState = { y: 0, active: false };

  const W = canvas.width;
  const H = canvas.height;

  const statusH = scrollStatus.height * W / scrollStatus.width;
  const navH = scrollNav.height * W / scrollNav.width;
  const viewportH = H - statusH - navH;

  const contentScale = W / scrollContent.width;
  const contentH = scrollContent.height * contentScale;
  const maxScroll = Math.max(0, contentH - viewportH);

  function drawDashboard() {

    ctx.fillStyle = '#23449B';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, statusH, W, viewportH);
    ctx.clip();

    ctx.drawImage(
      scrollContent,
      0,
      scrollState.y / contentScale,
      scrollContent.width,
      viewportH / contentScale,
      0,
      statusH,
      W,
      viewportH
    );

    ctx.restore();

    ctx.drawImage(scrollStatus, 0, 0, W, statusH);

    ctx.drawImage(
      scrollNav,
      0, H - navH, W, navH
    );
  }

  function startSmartScroll() {

    scrollState.active = true;
    paint();

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const stops = [0, 435, 1270, 2297, 3050, 3250, 99999]
      .map(y => Math.min(y * contentScale, maxScroll) / maxScroll);

    const scrolling = gsap.timeline({
      repeat: -1,
      repeatDelay: 3
    });

    stops.slice(1).forEach(stop => {
      scrolling.to(scrollState, {
        y: maxScroll * stop,
        duration: 1.15,
        delay: 2.5,
        ease: 'power2.inOut',
        onUpdate: paint
      });
    });

    scrolling.to(scrollState, {
      y: 0,
      duration: 2.2,
      delay: 3,
      ease: 'power2.inOut',
      onUpdate: paint
    });
  }

  // NIYAM PREMIUM PHONE V5

  let previousFrame = '';

  function paint() {

    const frameKey = [
      state.light.toFixed(4),
      state.mix.toFixed(4),
      state.zoom.toFixed(4),
      scrollState.active,
      Math.round(scrollState.y * 4) / 4
    ].join('|');

    if (frameKey === previousFrame) return;

    previousFrame = frameKey;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();

    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, 106.25);
    ctx.clip();

    ctx.fillStyle = '#08090c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = state.light * (1-state.mix);
    if (state.mix < 1 && state.light > 0) {
      drawImage(splash, state.zoom);
    }

    ctx.globalAlpha = state.light * state.mix;
    if (scrollState.active) {
      drawDashboard();
    } else {
      drawImage(home);
    }

    ctx.globalAlpha = 1;
    ctx.restore();

    texture.needsUpdate = true;
  }

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.86, 4.04),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      toneMapped: false
    })
  );

  screen.position.z = 0.129;
  model.add(screen);

  model.updateMatrixWorld(true);

  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());

  model.position.set(
    -center.x,
    -bounds.min.y,
    -center.z
  );

  model.traverse(object => {
    if (object.isMesh && object !== screen) {
      object.castShadow = true;
      object.receiveShadow = true;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      for (const material of materials) {

        if (!material || !material.isMeshStandardMaterial) {
          continue;
        }

        // Refine existing metallic surfaces only.
        // Preserve original model colours.

        if (material.metalness >= 0.5) {

          material.roughness = THREE.MathUtils.clamp(
            material.roughness * 0.88,
            0.24,
            0.65
          );

          material.envMapIntensity = 1.10;
          material.needsUpdate = true;
        }
      }
    }
  });

  group.add(model);
  const resizePhone = () => {
    const height = window.innerWidth <= 900 ? 4.75 : 5.10;
    group.scale.setScalar(height / size.y);
  };

  resizePhone();
  window.addEventListener('resize', resizePhone);

  group.position.set(0, platformTop + 5.5, 0);
  group.rotation.y = -Math.PI * 2 - 0.22;

  scene.add(group);

  paint();

  const timeline = gsap.timeline();

  timeline
    .to(group.position, {
      y: platformTop + 1.1,
      duration: 0.5,
      ease: 'power2.out'
    }, 0)

    .to(group.rotation, {
      y: -0.22,
      duration: 1.5,
      ease: 'power2.inOut'
    }, 0.5)

    .to(group.position, {
      y: platformTop,
      duration: 0.45,
      ease: 'power3.out'
    }, 2)

    .to(state, {
      light: 1,
      duration: 0.5,
      onUpdate: paint
    }, 2.5)

    .to(state, {
      mix: 1,
      zoom: 1,
      duration: 0.5,
      ease: 'power2.inOut',
      onUpdate: paint
    }, 4);

  timeline.call(() => {
  window.dispatchEvent(new Event('niyam:dashboard-ready'));
    startSmartScroll();
}, [], 4.8);

return { group, screen, timeline };
}






