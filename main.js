import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
// scene.background = new THREE.Color('#00ff40')
scene.background = new THREE.Color('#2c3a2f')

const aspect = window.innerWidth / window.innerHeight;

// const camera = new THREE.OrthographicCamera(-10*aspect,10*aspect,10,-10,0.1,1000);
// camera.position.set(5,5,5);
// camera.lookAt(0,0,0);

const camera = new THREE.PerspectiveCamera(75, aspect, 0.01, 1000);
camera.position.set(5,5,5);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

const materials = {
    basic: new THREE.MeshBasicMaterial({ color: '#c71212' }),
    lambert: new THREE.MeshLambertMaterial({ color: 'purple' }),
    normal: new THREE.MeshNormalMaterial(),
    phong: new THREE.MeshPhongMaterial({ color: '#1b27d8' }),
    std: new THREE.MeshStandardMaterial({ color: '#b823ab', roughness: 0.5 }),
    phy: new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: 0, transmission: 1.0, thickness: 1.5, ior: 1.5}),
    toon: new THREE.MeshToonMaterial({ color: 'purple' }),
    matcap: new THREE.MeshMatcapMaterial({ color: 'purple' }),
    depth: new THREE.MeshDepthMaterial(),
    shadow: new THREE.ShadowMaterial({ opacity: 0.5 })
};

const meshes = [
    new THREE.Mesh(new THREE.BoxGeometry(), materials.basic),
    new THREE.Mesh(new THREE.SphereGeometry(0.7,32,32), materials.basic),
    new THREE.Mesh(new THREE.ConeGeometry(0.7,1.5,32), materials.basic)
];

meshes[0].position.x = -2;
meshes[1].position.x = 0;
meshes[2].position.x = 2;

meshes.forEach(mesh => scene.add(mesh));

document.getElementById("updateBtn1").addEventListener("click", () => {
    const value = document.getElementById('mesh1').value;
    meshes[0].material = materials[value];
});

document.getElementById("updateBtn2").addEventListener("click", () => {
    const value = document.getElementById("mesh2").value;
    meshes[1].material = materials[value];
});

document.getElementById("updateBtn3").addEventListener("click", () => {
    const value = document.getElementById("mesh3").value;
    meshes[2].material = materials[value];
});

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const grdHlp = new THREE.GridHelper(10,10);
scene.add(grdHlp);

const plane = new THREE.Mesh(new THREE.PlaneGeometry(20,20), new THREE.MeshStandardMaterial({
    color: '#feffac',
    side: THREE.DoubleSide
}))

scene.add(plane);
plane.rotation.x = -Math.PI/2;
plane.position.y = -3;

const light1 = new THREE.DirectionalLight('#ffffff',3);
light1.position.set(5,5,5);

scene.add(light1);

const light2 = new THREE.DirectionalLight('#ffffff',3);
light2.position.set(-5,5,-5);

scene.add(light2);

const animate = () => {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene,camera);
}

animate();