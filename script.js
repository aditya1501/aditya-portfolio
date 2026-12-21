document.documentElement.classList.add("js");

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// The 3D hero is decoration: load it after the page, on wide screens only,
// and never for visitors who ask for reduced motion or data saving.
const wide = window.matchMedia("(min-width: 761px)").matches;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = navigator.connection && navigator.connection.saveData;

if (wide && !calm && !saveData) {
  window.addEventListener("load", () => {
    const lib = document.createElement("script");
    lib.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    lib.onload = () => { try { startHero(); } catch { /* no WebGL: the page works without it */ } };
    document.body.append(lib);
  });
}

function startHero() {
  const canvas = document.getElementById("hero-canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 14;

  scene.add(new THREE.AmbientLight(0x8080c0, 0.7));
  const light = new THREE.DirectionalLight(0xffffff, 0.9);
  light.position.set(6, 10, 8);
  scene.add(light);

  const shapes = [
    new THREE.OctahedronGeometry(1),
    new THREE.BoxGeometry(1.3, 1.3, 1.3),
    new THREE.TetrahedronGeometry(1.2),
    new THREE.SphereGeometry(0.8, 32, 32),
  ];
  const colors = [0x5ce1ff, 0x667eea, 0xff5cf0, 0x764ba2];
  // Fixed positions, so the layout is the same on every visit
  const spots = [[-2, 4, 0], [3.5, 5, -2], [5, 1, 0], [0.5, 0.5, 2], [-3.5, -1.5, -3], [3, -3.5, 1], [-1, -4.5, -1], [6, -5.5, -3], [6.5, 6.5, -5]];
  const items = spots.map((p, i) => {
    const mesh = new THREE.Mesh(shapes[i % 4], new THREE.MeshPhongMaterial({ color: colors[(i * 3) % 4], shininess: 90, flatShading: i % 4 !== 3 }));
    mesh.position.set(...p);
    mesh.userData = { y: p[1], phase: i * 1.7 };
    scene.add(mesh);
    return mesh;
  });

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  function draw(ms) {
    const t = ms / 1000;
    items.forEach((m, i) => {
      m.rotation.x = t * 0.25 + i;
      m.rotation.y = t * 0.2 + i;
      m.position.y = m.userData.y + Math.sin(t * 0.6 + m.userData.phase) * 0.4;
    });
    renderer.render(scene, camera);
  }
  // Stop drawing while the hero is off screen
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
  }).observe(canvas);
}
