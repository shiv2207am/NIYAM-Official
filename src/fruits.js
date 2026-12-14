// NIYAM NATURAL FRUITS V11
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export async function initFruits(scene) {

  const base = import.meta.env.BASE_URL;
  const loader = new THREE.TextureLoader();

  const [orange, berry] = await Promise.all([
    loader.loadAsync(base + 'assets/textures/orange.jpg'),
    loader.loadAsync(base + 'assets/textures/berry.jpg')
  ]);

  orange.colorSpace = THREE.SRGBColorSpace;
  berry.colorSpace = THREE.SRGBColorSpace;

  const root = new THREE.Group();
  scene.add(root);

  const items = [];

  const pulp = new THREE.MeshStandardMaterial({
    map: orange,
    roughness: 0.48,
    metalness: 0
  });

  const peel = new THREE.MeshStandardMaterial({
    color: 0xe88a24,
    roughness: 0.65,
    bumpMap: orange,
    bumpScale: 0.018
  });

  const blueberry = new THREE.MeshStandardMaterial({
    map: berry,
    bumpMap: berry,
    bumpScale: 0.006,
    roughness: 0.52,
    metalness: 0
  });

  const leafMaterial = new THREE.MeshStandardMaterial({
    color: 0x427b32,
    roughness: 0.52,
    side: THREE.DoubleSide
  });

  function place(mesh, x, y, z, optional = false) {

    mesh.position.set(x, y, z);
    root.add(mesh);

    items.push({
      mesh,
      x, y, z,
      optional,
      baseScale: mesh.scale.x,
      rx: mesh.rotation.x,
      ry: mesh.rotation.y,
      rz: mesh.rotation.z
    });
  }

  // Premium orange slices

  for (const [x,y,z,r] of [
    [-1.85,3.95,0.45,0.59],
    [1.95,1.45,0.65,0.48],
    [-2.35,2.75,-0.75,0.27]
  ]) {

    const slice = new THREE.Mesh(
      new THREE.CylinderGeometry(r,r,0.16,48),
      [peel,pulp,pulp]
    );

    slice.rotation.set(1.12,0.25,x*0.16);
    place(slice,x,y,z);
  }

  // Realistic blueberries

  for (const [x,y,z,r,optional] of [
    [1.78,4.35,0.1,0.23,false],
    [2.25,3.65,-0.25,0.16,true],
    [-2.05,1.85,0.35,0.20,false],
    [-1.65,1.45,0.45,0.13,true],
    [1.95,2.75,-0.45,0.14,true],
    [2.45,4.15,-0.65,0.15,true],
    [-2.35,1.35,-0.35,0.17,true],
    [-2.10,4.65,-0.65,0.18,true],
    [2.35,2.35,-0.55,0.12,true]
  ]) {

    const fruit = new THREE.Mesh(
      new THREE.SphereGeometry(r,28,20),
      blueberry
    );

    const crown = new THREE.Mesh(
      new THREE.TorusGeometry(r*0.22,r*0.075,8,10),
      new THREE.MeshStandardMaterial({
        color: 0x171b35,
        roughness: 0.85
      })
    );

    crown.position.z = r*0.97;
    fruit.add(crown);

    fruit.rotation.set(-0.4,0.35,0.1);
    place(fruit,x,y,z,optional);
  }

  // Organic curved leaves

  for (const [x,y,z,length,optional] of [
    [-2.15,2.85,-0.35,0.95,false],
    [2.15,4.65,-0.45,0.85,false],
    [1.65,1.15,-0.25,0.75,true],
    [-2.45,4.45,-0.65,0.85,true],
    [2.45,3.15,-0.85,0.95,true],
    [-2.15,0.95,-0.55,0.65,true],
    [1.65,5.05,-0.75,0.70,true]
  ]) {

    const geometry = new THREE.PlaneGeometry(1,1,24,16);
    const p = geometry.attributes.position;

    for(let i=0;i<p.count;i++){

      const u = p.getX(i);
      const v = p.getY(i);

      p.setXYZ(
        i,
        u*0.85,
        v*0.45*Math.cos(u*Math.PI),
        0.45*u*u-0.15*Math.abs(v)
      );
    }

    geometry.computeVertexNormals();

    const leaf = new THREE.Group();

    const surface = new THREE.Mesh(geometry, leafMaterial);
    leaf.add(surface);

    const veinMaterial = new THREE.LineBasicMaterial({
      color: 0x8ca95b,
      transparent: true,
      opacity: 0.42
    });

    function leafPoint(u, v) {
      return new THREE.Vector3(
        u * 0.85,
        v * 0.45 * Math.cos(u * Math.PI),
        0.45 * u * u - 0.15 * Math.abs(v) + 0.008
      );
    }

    const centerVein = []; const veinSegments = [];

    for (let j = 0; j <= 24; j++) {
      centerVein.push(leafPoint(j / 24 - 0.5, 0));
    }

    for(let i=1;i<centerVein.length;i++){ veinSegments.push(centerVein[i-1],centerVein[i]); }

    for (let j = 0; j < 6; j++) {
      const u = -0.35 + j * 0.11;

      for (const side of [-1, 1]) {
        const points = [];

        for (let k = 0; k <= 8; k++) {
          const t = k / 8;
          points.push(
            leafPoint(u + 0.10 * t, side * 0.43 * t)
          );
        }

        for(let i=1;i<points.length;i++){ veinSegments.push(points[i-1],points[i]); }
      }
    }

    leaf.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(veinSegments),veinMaterial));
    leaf.scale.setScalar(length);

    leaf.rotation.set(0.3,0.4,x*0.35);
    place(leaf,x,y,z,optional);
  }

  
// NIYAM FRUIT COLLECTION V4

const strawberryMat = new THREE.MeshStandardMaterial({
  color: 0xd51e36,
  roughness: 0.38
});

const seedMat = new THREE.MeshStandardMaterial({
  color: 0xffcf83,
  roughness: 0.65
});

const greenMat = new THREE.MeshStandardMaterial({
  color: 0x468b32,
  roughness: 0.5,
  side: THREE.DoubleSide
});

const seedGeo = new THREE.SphereGeometry(0.014, 6, 5);

// NIYAM PREMIUM FRUITS V5

try {

  const gltf = await new GLTFLoader().loadAsync(
    base + 'assets/models/fruits/strawberry.glb'
  );

  const original = gltf.scene;

  original.updateMatrixWorld(true);

  const bounds = new THREE.Box3().setFromObject(original);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());

  const longest = Math.max(size.x, size.y, size.z);

  if (!Number.isFinite(longest) || longest <= 0) {
    throw new Error('Invalid strawberry dimensions');
  }

  const normalization = 0.85 / longest;

  for (const [x,y,z,s] of [
    [-1.85,4.95,0.55,0.95],
    [1.95,3.25,0.75,0.80]
  ]) {

    const fruit = new THREE.Group();
    const normalized = new THREE.Group();
    const model = original.clone(true);

    model.position.sub(center);
    normalized.add(model);
    normalized.scale.setScalar(normalization);

    fruit.add(normalized);

    fruit.rotation.set(0.15,0.4,-0.35);
    fruit.scale.setScalar(s);

    place(fruit,x,y,z,false);
  }

} catch(error) {
  console.warn('Strawberry model unavailable:', error);
}

// KIWI SLICES

const kiwiCanvas = document.createElement('canvas');
kiwiCanvas.width = kiwiCanvas.height = 512;

const k = kiwiCanvas.getContext('2d');
 k.scale(2,2);

const gradient = k.createRadialGradient(
  128,128,12,128,128,128
);

gradient.addColorStop(0,'#f3edba');
gradient.addColorStop(0.28,'#d4e98c');
gradient.addColorStop(0.75,'#7fa43b');
gradient.addColorStop(1,'#64852b');

k.fillStyle = gradient;
k.fillRect(0,0,256,256);

for(let i=0;i<120;i++){

  const a = i*Math.PI*2/120;

  k.beginPath();
  k.moveTo(
    128+Math.cos(a)*24,
    128+Math.sin(a)*24
  );

  k.lineTo(
    128+Math.cos(a)*119,
    128+Math.sin(a)*119
  );

  k.strokeStyle = i%2 === 0
    ? 'rgba(240,255,180,0.14)'
    : 'rgba(45,80,12,0.10)';

  k.lineWidth = 0.7;
  k.stroke();
}


for(let i=0;i<48;i++){

  const a = i*Math.PI*2/48;
  const r = 65 + Math.sin(i*3.7)*17 + Math.cos(i*1.9)*5;

  k.save();
  k.translate(
    128+Math.cos(a)*r,
    128+Math.sin(a)*r
  );
  k.rotate(a);
  k.fillStyle = '#252b19';
  k.beginPath();
  k.ellipse(0,0,3.2+Math.sin(i*2.7)*0.7,1.4,0,0,Math.PI*2);
  k.fill();
  k.restore();
}

const kiwiTexture = new THREE.CanvasTexture(kiwiCanvas);
kiwiTexture.colorSpace = THREE.SRGBColorSpace;

const kiwiFace = new THREE.MeshStandardMaterial({
  map: kiwiTexture,
  roughness: 0.45
});

const kiwiSkin = new THREE.MeshStandardMaterial({
  color: 0x79512d,
  roughness: 0.85
});

for(const [x,y,z,r] of [
  [1.95,4.85,0.55,0.38],
  [-2.15,1.25,0.55,0.32]
]){

  const kiwi = new THREE.Mesh(
    new THREE.CylinderGeometry(r,r,0.13,40),
    [kiwiSkin,kiwiFace,kiwiFace]
  );

  kiwi.rotation.set(1.15,0.3,-0.35);
  place(kiwi,x,y,z,false);
}

// RASPBERRY CLUSTERS

const raspberryMat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  roughness: 0.48
});

const raspberryGeo = new THREE.SphereGeometry(
  0.09,10,8
);

for(const [x,y,z] of [
  [-2.45,2.35,0.65],
  [2.35,1.05,0.55]
]){

  const cluster = new THREE.Group();

  const berries = new THREE.InstancedMesh(
    raspberryGeo,raspberryMat,19
  );

  const dummy = new THREE.Object3D();

  for(let i=0;i<19;i++){

    const v = 1-2*(i+0.5)/19;
    const a = i*2.399963;
    const r = Math.sqrt(1-v*v);

    dummy.position.set(
      Math.cos(a)*r*0.15,
      v*0.20,
      Math.sin(a)*r*0.15
    );

    dummy.scale.set(
      0.90 + Math.sin(i*2.3)*0.12,
      1.05 + Math.cos(i*1.7)*0.12,
      0.94 + Math.sin(i*1.9)*0.10
    );

    berries.setColorAt(
      i,
      new THREE.Color().setHSL(
        0.965 + Math.sin(i*2.1)*0.012,
        0.68 + Math.cos(i*1.7)*0.08,
        0.38 + Math.sin(i*3.1)*0.055
      )
    );

    dummy.updateMatrix();
    berries.setMatrixAt(i,dummy.matrix);
  }

  cluster.add(berries);
  place(cluster,x,y,z,true);
}

// VISIBLE BOTANICAL LEAVES

for(const [x,y,z,a] of [
  [-2.45,3.35,0.65,-0.65],
  [2.35,3.85,0.55,0.65],
  [-1.95,5.05,0.35,0.35],
  [2.05,0.85,0.65,-0.35]
]){

  const leaf = new THREE.Mesh(
    new THREE.PlaneGeometry(1,1,20,12),
    greenMat
  );

  const lp = leaf.geometry.attributes.position;

  for(let j=0;j<lp.count;j++){

    const u = lp.getX(j);
    const v = lp.getY(j);

    lp.setXYZ(
      j,
      u*0.78,
      v*0.38*Math.cos(u*Math.PI),
      0.32*u*u-0.12*Math.abs(v)
    );
  }

  lp.needsUpdate = true;
  leaf.geometry.computeVertexNormals();
  leaf.rotation.set(0.25,0.35,a);

  place(leaf,x,y,z,true);
}

const started = performance.now();

const motionPreference = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

  return function updateFruits(){

    const t = (performance.now()-started)/1000;
    const mobile = window.innerWidth <= 600;
    const reduced = motionPreference.matches;

    root.scale.setScalar(mobile ? 0.87 : 1);
    root.position.y = mobile ? 0.25 : 0;

    items.forEach((item,i) => {

      const {mesh,x,y,z,rx,ry,rz,optional} = item;

      mesh.visible = !(mobile && optional);
      mesh.scale.setScalar(
        item.baseScale * (mobile ? 1.05 : (optional ? 1.05 : 1.25))
      );

      mesh.position.set(
        x + (reduced ? 0 : 0.06*Math.sin(t*0.5+i)),
        y + (reduced ? 0 : 0.16*Math.sin(t*0.55+i)),
        z
      );

      mesh.rotation.set(
        rx,
        ry + (reduced ? 0 : 0.24*Math.sin(t*0.45+i)),
        rz + (reduced ? 0 : 0.08*Math.sin(t*0.6+i))
      );
    });
  };
}





