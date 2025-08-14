// Set year
document.getElementById('year').textContent = new Date().getFullYear();

// Three.js background
(function(){
  const canvas = document.getElementById('bg');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 100);
  camera.position.z = 5;

  const light = new THREE.PointLight(0x7ac8ff, 1);
  light.position.set(5,5,5);
  scene.add(light);

  const geometry = new THREE.IcosahedronGeometry(2, 0);
  const material = new THREE.MeshStandardMaterial({ color: 0x0f1629, metalness: 0.6, roughness: 0.3 });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  function resize(){
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  function animate(){
    requestAnimationFrame(animate);
    mesh.rotation.x += 0.005;
    mesh.rotation.y += 0.005;
    renderer.render(scene, camera);
  }
  animate();
})();
