import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const container = document.querySelector("#viewer");
const status = document.querySelector("#load-state");
const loading = document.querySelector(".loading");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#070908");

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
camera.position.set(0, 0.2, 8.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
container.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(4, 5, 6); scene.add(key);
const limeLight = new THREE.PointLight(0xb6ff35, 22, 14);
limeLight.position.set(-3, 1, 3); scene.add(limeLight);
const rimLight = new THREE.PointLight(0xffffff, 12, 12);
rimLight.position.set(3, -2, -3); scene.add(rimLight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 4;
controls.maxDistance = 14;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.65;

let modelRoot = null;
const loader = new GLTFLoader();
loader.load(
  "./double_helix_magnetic_particles.glb",
  (gltf) => {
    modelRoot = gltf.scene;
    const box = new THREE.Box3().setFromObject(modelRoot);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    modelRoot.position.sub(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 4.4 / maxDim;
    modelRoot.scale.setScalar(scale);
    scene.add(modelRoot);
    loading?.remove();
    status.textContent = "MODEL READY";
  },
  (event) => {
    if (event.total) status.textContent = `${Math.round(event.loaded / event.total * 100)}% LOADED`;
  },
  (error) => {
    console.error("Could not load GLB model:", error);
    status.textContent = "MODEL LOAD ERROR";
    if (loading) loading.innerHTML = '<span style="color:#b6ff35">MODEL NOT FOUND — CHECK ASSETS PATH</span>';
  }
);

function resize() {
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
new ResizeObserver(resize).observe(container);
resize();

document.querySelector("#reset-btn").addEventListener("click", () => {
  camera.position.set(0, 0.2, 8.5);
  controls.target.set(0, 0, 0);
  controls.update();
});
const spinButton = document.querySelector("#spin-btn");
spinButton.addEventListener("click", () => {
  controls.autoRotate = !controls.autoRotate;
  spinButton.setAttribute("aria-pressed", String(controls.autoRotate));
  spinButton.innerHTML = `AUTO ROTATE <span class="toggle ${controls.autoRotate ? "on" : ""}"></span>`;
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
