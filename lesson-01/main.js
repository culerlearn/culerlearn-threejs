import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1026);

const points = [];
for (let i = 0; i < 3000; i++) {
  const point = new THREE.Vector3().randomDirection();
  points.push(point.multiplyScalar(100 + Math.random() * 100));
}
const shape = new THREE.BufferGeometry().setFromPoints(points);
const dots = new THREE.PointsMaterial({ size: 1.1, color: 0xffffff });
scene.add(new THREE.Points(shape, dots));

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);

renderer.render(scene, camera);
