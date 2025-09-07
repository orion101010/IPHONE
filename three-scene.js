// three-scene.js
// Minimal Three.js scene for a smooth animated object with subtle parallax.
// Uses a low-poly "device-like" geometry simulated with lathe + extrude.
// If you prefer, replace with a GLTF loader to load a proper 3D model.

(function initThree(){
  const el = document.getElementById('three-canvas');
  if(!el) return;

  // Detect reduced motion (opt-out heavy animations)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene, camera, renderer
  const scene = new THREE.Scene();
  const w = el.clientWidth;
  const h = el.clientHeight;
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputEncoding = THREE.sRGBEncoding;
  el.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(35, w/h, 0.1, 100);
  camera.position.set(0, 0, 6);

  // Lights
  const amb = new THREE.HemisphereLight(0xffffff, 0x444444, 0.7);
  scene.add(amb);
  const key = new THREE.DirectionalLight(0xffffff, 0.8);
  key.position.set(5,5,5);
  scene.add(key);

  // Geometry: smooth rounded slab to represent a product
  const geom = new THREE.BoxGeometry(3.0, 1.8, 0.18, 48, 48, 8);
  // create a subtle bevel by moving vertices on edges
  for(let i=0;i<geom.attributes.position.count;i++){
    const y = geom.attributes.position.getY(i);
    const z = geom.attributes.position.getZ(i);
    // curve the top/bottom slightly
    geom.attributes.position.setZ(i, z + Math.sin(y*2.2)*0.005);
  }
  geom.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: 0xeaeef6,
    metalness: 0.12,
    roughness: 0.18,
    envMapIntensity: 0.8,
    clearcoat: 0.18,
    clearcoatRoughness: 0.05
  });

  const mesh = new THREE.Mesh(geom, mat);
  scene.add(mesh);

  // subtle rotation anchor
  let mouseX = 0, mouseY = 0;
  function onMove(e){
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    const y = (e.touches ? e.touches[0].clientY : e.clientY);
    const rect = el.getBoundingClientRect();
    mouseX = ((x - rect.left) / rect.width - 0.5) * 2;
    mouseY = ((y - rect.top) / rect.height - 0.5) * 2;
  }
  window.addEventListener('mousemove', onMove, {passive:true});
  window.addEventListener('touchmove', onMove, {passive:true});

  // responsive
  window.addEventListener('resize', ()=>{
    const w = el.clientWidth, h = el.clientHeight;
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h);
  });

  // animation loop
  let t = 0;
  function animate(){
    t += 0.006;
    // base idle motion
    mesh.rotation.y = Math.sin(t*0.6) * 0.06;
    mesh.rotation.x = Math.sin(t*0.35) * 0.03;
    // parallax from pointer
    mesh.rotation.y += mouseX * 0.08;
    mesh.rotation.x += -mouseY * 0.06;

    // subtle y float and z position tweak
    mesh.position.y = Math.sin(t*0.9)*0.03;
    renderer.render(scene, camera);
    if(!prefersReduced) requestAnimationFrame(animate);
  }
  animate();

  // minimal orbit controls for debugging (disabled by default)
  // const controls = new THREE.OrbitControls(camera, renderer.domElement);
  // controls.enableDamping = true;
})();
