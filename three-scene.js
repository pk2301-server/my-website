// ===============================
// THREE.JS UNIVERSE BACKGROUND
// ===============================

const canvas = document.querySelector("#bg");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(window.devicePixelRatio);

renderer.setSize(window.innerWidth, window.innerHeight);

// =====================================
// STARS
// =====================================

const starGeometry = new THREE.BufferGeometry();

const starCount = 6000;

const positions = [];

for (let i = 0; i < starCount; i++) {

    positions.push(

        (Math.random() - 0.5) * 400,
        (Math.random() - 0.5) * 400,
        (Math.random() - 0.5) * 400

    );

}

starGeometry.setAttribute(

    'position',

    new THREE.Float32BufferAttribute(positions, 3)

);

const starMaterial = new THREE.PointsMaterial({

    color: 0xffffff,

    size: 0.7,

    transparent: true,

    opacity: 0.8

});

const stars = new THREE.Points(starGeometry, starMaterial);

scene.add(stars);

// =====================================
// PLANET
// =====================================

const planetGeometry = new THREE.SphereGeometry(

    6,

    64,

    64

);

const planetMaterial = new THREE.MeshStandardMaterial({

    color: 0x1e90ff,

    roughness: 0.4,

    metalness: 0.8,

    emissive: 0x111155,

    emissiveIntensity: 0.5

});

const planet = new THREE.Mesh(

    planetGeometry,

    planetMaterial

);

planet.position.set(12, 2, -20);

scene.add(planet);

// =====================================
// GLOW ATMOSPHERE
// =====================================

const glowGeometry = new THREE.SphereGeometry(

    6.5,

    64,

    64

);

const glowMaterial = new THREE.MeshBasicMaterial({

    color: 0x00ffff,

    transparent: true,

    opacity: 0.12,

    side: THREE.BackSide

});

const glow = new THREE.Mesh(

    glowGeometry,

    glowMaterial

);

planet.add(glow);

// =====================================
// LIGHTS
// =====================================

const ambient = new THREE.AmbientLight(

    0xffffff,

    0.8

);

scene.add(ambient);

const light = new THREE.PointLight(

    0x00ffff,

    3

);

light.position.set(

    20,

    20,

    20

);

scene.add(light);

// =====================================
// FLOATING PARTICLES
// =====================================

const particles = [];

const particleGeometry = new THREE.SphereGeometry(

    0.08,

    8,

    8

);

const particleMaterial = new THREE.MeshBasicMaterial({

    color: 0x00ffff

});

for (let i = 0; i < 250; i++) {

    const p = new THREE.Mesh(

        particleGeometry,

        particleMaterial

    );

    p.position.set(

        (Math.random() - 0.5) * 150,

        (Math.random() - 0.5) * 150,

        (Math.random() - 0.5) * 150

    );

    particles.push(p);

    scene.add(p);

}

// =====================================
// MOUSE CAMERA
// =====================================

let mouseX = 0;

let mouseY = 0;

document.addEventListener("mousemove",(e)=>{

const x=(e.clientX/window.innerWidth-.5);

const y=(e.clientY/window.innerHeight-.5);

gsap.to(camera.position,{

x:x*8,

y:-y*5,

duration:1.5,

ease:"power3.out"

});

});

// =====================================
// ANIMATION
// =====================================

function animate() {

    requestAnimationFrame(animate);

    stars.rotation.y += 0.0002;

    stars.rotation.x += 0.00005;

    planet.rotation.y += 0.003;

    planet.rotation.x += 0.0005;

    glow.rotation.y -= 0.001;

    particles.forEach((p, index) => {

        p.position.y +=

            Math.sin(Date.now() * 0.001 + index) * 0.003;

    });

    camera.position.x +=

        (mouseX - camera.position.x) * 0.03;

    camera.position.y +=

        (-mouseY - camera.position.y) * 0.03;

    camera.lookAt(scene.position);

    renderer.render(scene, camera);

}

function startAnimation() {
  animate();
}

function shootingStar(){

const geometry=new THREE.SphereGeometry(.12,8,8);

const material=new THREE.MeshBasicMaterial({

color:0xffffff

});

const star=new THREE.Mesh(geometry,material);

star.position.set(

-120,

Math.random()*80-40,

-80

);

scene.add(star);

gsap.to(star.position,{

x:120,

y:-60,

duration:1.6,

ease:"none",

onComplete:()=>{

scene.remove(star);

}

});

}

setInterval(()=>{

light.intensity=2.5+Math.random()*1.5;

},150);

animate()
{
    animateParticles();
planet.rotation.y+=0.003;

planet.rotation.x+=0.0004;

glow.scale.x=1+Math.sin(Date.now()*0.001)*0.03;

glow.scale.y=glow.scale.x;

glow.scale.z=glow.scale.x;

}

// =====================================
// RESIZE
// =====================================

window.addEventListener("resize", () => {

    camera.aspect =

        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );

});

renderer.outputEncoding=THREE.sRGBEncoding;

renderer.physicallyCorrectLights=true;

renderer.toneMapping=THREE.ACESFilmicToneMapping;

renderer.toneMappingExposure=1.2;

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));