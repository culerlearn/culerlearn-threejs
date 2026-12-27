import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color('skyblue');

const camera = new THREE.PerspectiveCamera(
    60,                       // view angle
    innerWidth / innerHeight, // shape
    0.1, 500);                // near, far

camera.position.set(3, 2.5, 4);
camera.lookAt(0, 0.5, 0);

const renderer = new THREE.WebGLRenderer(
    { antialias: true });   // smooth edges
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);

// soft light from sky and ground
scene.add(new THREE.HemisphereLight('white', 'tan', 1.5));

// the sun: light from one direction
const sun = new THREE.DirectionalLight('white', 2);
sun.position.set(3, 6, 2);
scene.add(sun);

renderer.shadowMap.enabled = true;
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 'teal' })
);
scene.add(cube);
cube.position.y = 0.8;
cube.castShadow = true;

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(6, 6),
  new THREE.MeshStandardMaterial({ color: 'white' })
);
floor.rotation.x = -Math.PI / 2; // flat
floor.receiveShadow = true;
scene.add(floor);

renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
