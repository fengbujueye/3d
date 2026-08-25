import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.getElementById("scene");
const statusEl = document.getElementById("status");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);
scene.fog = new THREE.Fog(0x0b0f1a, 8, 22);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
const DEFAULT_CAMERA = new THREE.Vector3(3.2, 2.4, 4.6);
camera.position.copy(DEFAULT_CAMERA);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;

// Lighting
scene.add(new THREE.AmbientLight(0x6f86c4, 0.6));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(5, 6, 4);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x4f9dff, 1.2, 40);
rimLight.position.set(-6, -3, -4);
scene.add(rimLight);

// Ground grid for spatial reference
const grid = new THREE.GridHelper(24, 24, 0x39507f, 0x1c2740);
grid.position.y = -1.6;
scene.add(grid);

const geometries = {
  icosahedron: () => new THREE.IcosahedronGeometry(1.3, 0),
  box: () => new THREE.BoxGeometry(1.8, 1.8, 1.8),
  torusKnot: () => new THREE.TorusKnotGeometry(0.9, 0.32, 160, 24),
  sphere: () => new THREE.SphereGeometry(1.4, 48, 32),
};

const material = new THREE.MeshStandardMaterial({
  color: 0x4f9dff,
  metalness: 0.3,
  roughness: 0.25,
  flatShading: true,
});

let mesh = new THREE.Mesh(geometries.icosahedron(), material);
scene.add(mesh);

function setShape(name) {
  const factory = geometries[name] ?? geometries.icosahedron;
  mesh.geometry.dispose();
  mesh.geometry = factory();
}

// UI wiring
const shapeEl = document.getElementById("shape");
const colorEl = document.getElementById("color");
const speedEl = document.getElementById("speed");
const wireframeEl = document.getElementById("wireframe");
const resetEl = document.getElementById("reset");

let rotationSpeed = 1;

shapeEl.addEventListener("change", (e) => setShape(e.target.value));
colorEl.addEventListener("input", (e) => material.color.set(e.target.value));
speedEl.addEventListener("input", (e) => {
  rotationSpeed = Number(e.target.value);
});
wireframeEl.addEventListener("change", (e) => {
  material.wireframe = e.target.checked;
});
resetEl.addEventListener("click", () => {
  camera.position.copy(DEFAULT_CAMERA);
  controls.target.set(0, 0, 0);
  controls.update();
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  mesh.rotation.x += delta * 0.35 * rotationSpeed;
  mesh.rotation.y += delta * 0.6 * rotationSpeed;
  controls.update();
  renderer.render(scene, camera);
}

animate();

statusEl.textContent = `Ready · Three.js r${THREE.REVISION}`;
