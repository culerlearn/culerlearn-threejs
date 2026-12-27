import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color('skyblue');

const camera = new THREE.PerspectiveCamera(
    60,                       // view angle
    innerWidth / innerHeight, // shape
    0.1, 500);                // near, far

camera.position.set(2, 1.5, 3);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);

// soft light from sky and ground
scene.add(new THREE.HemisphereLight('white', 'tan', 1.5));

// the sun: light from one direction
const sun = new THREE.DirectionalLight('white', 2);
sun.position.set(3, 6, 2);
scene.add(sun);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 'teal' })
);
scene.add(cube);

renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});
