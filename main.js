import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { bitangentWorld } from "three/tsl";

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020202);
scene.fog = new THREE.Fog(0x020202, 10, 1000);

//camera and renderer
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  2000,
);
camera.position.set(15, 6, 40);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
// the light
const ambient = new THREE.AmbientLight(0x111111);
scene.add(ambient);

//the ground
const planeGeometry = new THREE.PlaneGeometry(500, 500);
const planeMaterial = new THREE.MeshStandardMaterial({
  color: 0x080808,
  roughness: 1,
  metalness: 0,
  side: THREE.DoubleSide,
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.receiveShadow = true;
plane.rotation.x = Math.PI / 2;
scene.add(plane);
plane.position.y = -7.5;
// the moon
const geometry = new THREE.SphereGeometry(3, 20, 20);
const material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0xffffff,
  emissiveIntensity: 2,
});
const moon = new THREE.Mesh(geometry, material);
scene.add(moon);
moon.position.x = -30;
moon.position.y = 25;
moon.position.z = -10;
moon.castShadow = true;
//moon light
const moonLight = new THREE.PointLight(0xffffdd, 2, 900);
moonLight.position.copy(moon.position);
scene.add(moonLight);
// curved text over the moon

//half moon
const Hgeometry = new THREE.SphereGeometry(
  2,
  80,
  20,
  0,
  0.339292006587698,
  6.283185307179586,
  3.141592653589793,
);
const Hmaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0xffffff,
  emissiveIntensity: 2,
});
const Hmoon = new THREE.Mesh(Hgeometry, Hmaterial);
scene.add(Hmoon);
Hmoon.position.x = 20;
Hmoon.position.y = 20;
Hmoon.position.z = -10;
// the star
const Sgeometry = new THREE.OctahedronGeometry(0.5);
const Smaterial = new THREE.MeshStandardMaterial({ color: 0xffffdd });
const star = new THREE.Mesh(Sgeometry, Smaterial);
scene.add(star);
star.position.x = 21;
star.position.y = 20;
star.position.z = -10;

// the tower
const tower = new THREE.Group();

const Tgeometry = new THREE.CylinderGeometry(3.2, 3.2, 0.5, 20, 1, false);
const Tmaterial = new THREE.MeshStandardMaterial({
  color: 0xdddddd,
  wireframe: true,
});
const top = new THREE.Mesh(Tgeometry, Tmaterial);
top.openEnded = true;
top.position.y = 1;
//middle
const Mgeometry = new THREE.CylinderGeometry(2.7, 3, 15, 20, 1, false);
const Mmaterial = new THREE.MeshStandardMaterial({
  color: 0xbfbfbf,
});
const middle = new THREE.Mesh(Mgeometry, Mmaterial);
middle.position.y = 4.5;
const top2 = new THREE.Mesh(Tgeometry, Tmaterial);
top2.openEnded = true;
top2.position.y = 6.5;
const top3 = new THREE.Mesh(Tgeometry, Tmaterial);
top3.openEnded = true;
top3.position.y = 9.5;
const top4 = new THREE.Mesh(Tgeometry, Tmaterial);
top4.openEnded = true;
top4.position.y = 12;
//dome
const Dgeometry = new THREE.SphereGeometry(
  3,
  100,
  100,
  5,
  Math.PI * 2,
  0,
  Math.PI / 2,
);
const Dmaterial = new THREE.MeshStandardMaterial({
  color: 0xdddddd,
});
const Ddome = new THREE.Mesh(Dgeometry, Dmaterial);
Ddome.position.y = 12;
//dome tip
const Dtgeometry = new THREE.ConeGeometry(0.5, 2, 20);
const Dtmaterial = new THREE.MeshStandardMaterial({
  color: 0xdddddd,
});
const Dtip = new THREE.Mesh(Dtgeometry, Dtmaterial);
Dtip.position.y = 15.5;

tower.add(middle);
tower.add(top);
tower.add(top2);
tower.add(top3);
tower.add(Dtip);

tower.add(top4);
tower.add(Ddome);
scene.add(tower);
tower.position.x = -1;
tower.position.y = -4.5;

const rimLight = new THREE.DirectionalLight(0xffffff, 1);
rimLight.position.set(-20, 30, 20);
scene.add(rimLight);

//controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = true;
controls.enableZoom = true;
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.rotateSpeed = 0.5;
controls.minDistance = 10;
controls.maxDistance = 100;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.3; // slow cinematic speed

const fillLight = new THREE.DirectionalLight(0x4444ff, 0.3);
fillLight.position.set(20, 10, 10);
scene.add(fillLight);
//animate
function animate() {
  requestAnimationFrame(animate);
  const t = Date.now() * 0.001;

  camera.position.y = 6 + Math.sin(t * 0.5) * 0.5;
  //tower
  tower.rotation.y += 0.002;
  controls.update();

  renderer.render(scene, camera);
}
animate();
