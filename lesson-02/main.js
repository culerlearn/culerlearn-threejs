import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color('skyblue');

const camera = new THREE.PerspectiveCamera(
    60,                       // view angle
    innerWidth / innerHeight, // shape
    0.1, 500);                // near, far

const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
document.body.append(renderer.domElement);

const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial());
cube.position.z = -3;   // 3 m ahead
scene.add(cube);

renderer.render(scene, camera);
