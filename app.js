import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==========================================
// Celestial Body Configurations & Statistics
// ==========================================
const celestialData = {
    sun: {
        name: 'Sun',
        type: 'Star',
        radius: 12,
        distance: 0,
        speed: 0,
        axialSpeed: 0.05, // slightly faster solar rotation
        tilt: 0.13, // 7.25 degrees tilt
        inclination: 0,
        color: '#ffaa00',
        diameter: '1,392,700 km',
        distanceText: '0 km',
        period: 'N/A',
        temp: '5,500 °C',
        description: 'The star at the center of the Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core. It comprises 99.86% of the mass of the entire Solar System.',
        fact: 'Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.'
    },
    mercury: {
        name: 'Mercury',
        type: 'Planet',
        radius: 1.8, // increased from 1.0
        distance: 24,
        speed: 0.04,
        axialSpeed: 0.5, // increased from 0.008
        tilt: 0.0005, // 0.03 deg
        inclination: 7.0,
        color: '#9e9e9e',
        diameter: '4,879 km',
        distanceText: '57.9M km',
        period: '88 Earth Days',
        temp: '-173 to 427 °C',
        description: 'The smallest and closest planet to the Sun. A year on Mercury is just 88 Earth days, but it rotates so slowly that a single day-night cycle lasts 176 Earth days.',
        fact: 'Despite being closest to the Sun, it is not the hottest planet—Venus is.'
    },
    venus: {
        name: 'Venus',
        type: 'Planet',
        radius: 2.8, // increased from 1.6
        distance: 36, // increased from 32
        speed: 0.015,
        axialSpeed: -0.4, // increased from -0.002
        tilt: 3.09, // 177 deg
        inclination: 3.4,
        color: '#e39d52',
        diameter: '12,104 km',
        distanceText: '108.2M km',
        period: '225 Earth Days',
        temp: '462 °C',
        description: 'The second planet from the Sun. It has a thick, toxic atmosphere filled with carbon dioxide and sulfuric acid clouds, trapping heat in a runaway greenhouse effect.',
        fact: 'Venus rotates backwards (retrograde) compared to most other planets.'
    },
    earth: {
        name: 'Earth',
        type: 'Planet',
        radius: 3.2, // increased from 1.8
        distance: 48, // increased from 42
        speed: 0.01,
        axialSpeed: 0.8, // increased from 0.02
        tilt: 0.41, // 23.4 deg
        inclination: 0.0,
        color: '#4292f4',
        diameter: '12,742 km',
        distanceText: '149.6M km',
        period: '365.25 Days',
        temp: '-89 to 58 °C',
        description: 'Our home planet, and the third from the Sun. It is the only known celestial body to harbor life, with vast liquid water oceans and a protective oxygen-nitrogen atmosphere.',
        fact: 'Earth is the only planet in our solar system not named after a mythological god.'
    },
    mars: {
        name: 'Mars',
        type: 'Planet',
        radius: 2.4, // increased from 1.3
        distance: 60, // increased from 52
        speed: 0.008,
        axialSpeed: 0.7, // increased from 0.018
        tilt: 0.44, // 25.2 deg
        inclination: 1.85,
        color: '#e55c43',
        diameter: '6,779 km',
        distanceText: '227.9M km',
        period: '687 Earth Days',
        temp: '-153 to 20 °C',
        description: 'The fourth planet from the Sun. Often called the Red Planet due to iron oxide (rust) on its surface, creating a thin, cold desert world with polar ice caps.',
        fact: 'Mars is home to Olympus Mons, the largest volcano in the solar system, which is three times the height of Mt. Everest.'
    },
    jupiter: {
        name: 'Jupiter',
        type: 'Planet',
        radius: 7.2, // increased from 4.2
        distance: 78, // increased from 68
        speed: 0.003,
        axialSpeed: 1.5, // increased from 0.04
        tilt: 0.05, // 3.1 deg
        inclination: 1.3,
        color: '#d4a373',
        diameter: '139,820 km',
        distanceText: '778.5M km',
        period: '11.8 Years',
        temp: '-108 °C',
        description: 'The fifth planet from the Sun and the largest in our solar system. It is a massive gas giant with dynamic atmospheric bands, 95 moons, and a colossal persistent storm.',
        fact: 'Jupiter\'s Great Red Spot is a giant hurricane wider than the Earth that has raged for over 300 years.'
    },
    saturn: {
        name: 'Saturn',
        type: 'Planet',
        radius: 6.2, // increased from 3.6
        distance: 98, // increased from 86
        speed: 0.0015,
        axialSpeed: 1.2, // increased from 0.035
        tilt: 0.47, // 26.7 deg
        inclination: 2.5,
        color: '#e9c46a',
        hasRings: true,
        diameter: '116,460 km',
        distanceText: '1.4B km',
        period: '29.4 Years',
        temp: '-139 °C',
        description: 'The sixth planet from the Sun. A gas giant famous for its massive, spectacular ring system made of billions of ice particles, rocky debris, and cosmic dust.',
        fact: 'Saturn is the least dense planet in the solar system; it could literally float in water!'
    },
    uranus: {
        name: 'Uranus',
        type: 'Planet',
        radius: 4.6, // increased from 2.6
        distance: 118, // increased from 106
        speed: 0.0006,
        axialSpeed: -1.0, // increased from -0.03
        tilt: 1.71, // 97.8 deg (on its side)
        inclination: 0.77,
        color: '#83c5be',
        diameter: '50,724 km',
        distanceText: '2.9B km',
        period: '84 Years',
        temp: '-197 °C',
        description: 'The seventh planet from the Sun. An ice giant with a pale cyan hue due to atmospheric methane, unique because it rotates completely on its side.',
        fact: 'Uranus is the coldest planet in the Solar System, even colder than Neptune.'
    },
    neptune: {
        name: 'Neptune',
        type: 'Planet',
        radius: 4.4, // increased from 2.5
        distance: 138, // increased from 124
        speed: 0.0004,
        axialSpeed: 1.0, // increased from 0.032
        tilt: 0.49, // 28.3 deg
        inclination: 1.77,
        color: '#4ea8de',
        diameter: '49,244 km',
        distanceText: '4.5B km',
        period: '164.8 Years',
        temp: '-201 °C',
        description: 'The eighth and most distant planet from the Sun. A cold, dark, and ice-giant world swept by supersonic winds that are the fastest recorded in the solar system.',
        fact: 'Neptune was the first planet discovered through mathematical predictions rather than telescopes.'
    }
};

// ==========================================
// Setup Three.js Core Variables
// ==========================================
let scene, camera, renderer, controls;
let starfield;
let asteroidBelt;
const orbitLines = [];
const celestialObjects = {}; // stores custom structures representing each body
let simulationSpeed = 1.0;
let isPaused = false;
let focusedKey = null;

// Camera transition variables
let isCameraLerping = false;
const targetCameraPos = new THREE.Vector3();
const targetControlsTarget = new THREE.Vector3();
const LERP_FACTOR = 0.08;

// Time and Clock
const clock = new THREE.Clock();

// ==========================================
// Dynamic Procedural Canvas Textures
// ==========================================
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function createProceduralTexture(key, colorHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    // Fill background base color
    ctx.fillStyle = colorHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (key === 'sun') {
        // Core solar activity
        ctx.fillStyle = '#ff6a00';
        for (let i = 0; i < 180; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const r = 15 + Math.random() * 45;
            const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
            grad.addColorStop(0, 'rgba(255, 235, 120, 0.9)');
            grad.addColorStop(0.3, 'rgba(255, 140, 0, 0.6)');
            grad.addColorStop(0.7, 'rgba(255, 30, 0, 0.2)');
            grad.addColorStop(1, 'rgba(255, 0, 0, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
        // Bright active regions
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const r = 5 + Math.random() * 12;
            const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
            grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            grad.addColorStop(1, 'rgba(255, 200, 50, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    } else if (key === 'mercury') {
        // Cratered, ancient gray surface
        for (let i = 0; i < 150; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const r = 3 + Math.random() * 15;
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(50, 50, 50, 0.55)' : 'rgba(200, 200, 200, 0.35)';
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
        }
    } else if (key === 'venus') {
        // Toxic sulfuric atmosphere bands
        for (let i = 0; i < 40; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const w = 80 + Math.random() * 220;
            const h = 8 + Math.random() * 24;
            
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(-Math.PI / 16); 
            
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0, 'rgba(255, 248, 200, 0.05)');
            grad.addColorStop(0.5, 'rgba(215, 137, 56, 0.3)');
            grad.addColorStop(1, 'rgba(120, 70, 20, 0.05)');
            
            ctx.fillStyle = grad;
            ctx.fillRect(-w/2, -h/2, w, h);
            ctx.restore();
        }
    } else if (key === 'earth') {
        // Deep blue oceans, green-brown landmasses
        ctx.fillStyle = '#226330'; // Green continents
        
        const numLand = 9;
        for (let l = 0; l < numLand; l++) {
            const lx = (canvas.width / numLand) * (l + 0.5) + (Math.random() - 0.5) * 40;
            const ly = canvas.height * 0.5 + (Math.random() - 0.5) * 70;
            const lr = 35 + Math.random() * 45;
            
            ctx.beginPath();
            for (let a = 0; a < Math.PI * 2; a += 0.15) {
                const noiseRadius = lr * (0.6 + Math.random() * 0.5);
                const px = lx + Math.cos(a) * noiseRadius;
                const py = ly + Math.sin(a) * noiseRadius * 0.8;
                if (a === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
        }
        
        // Brown mountains inside land
        ctx.fillStyle = '#59402a';
        for (let i = 0; i < 25; i++) {
            const x = Math.random() * canvas.width;
            const y = 60 + Math.random() * 136;
            const r = 8 + Math.random() * 16;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // White ice caps at poles
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, 18);
        ctx.fillRect(0, canvas.height - 18, canvas.width, 18);
        
        // Translucent cloud patterns
        for (let i = 0; i < 30; i++) {
            const x = Math.random() * canvas.width;
            const y = 30 + Math.random() * 190;
            const r = 12 + Math.random() * 32;
            const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
            grad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
            grad.addColorStop(0.8, 'rgba(255, 255, 255, 0.25)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    } else if (key === 'mars') {
        // Red planet with dark spots and polar caps
        ctx.fillStyle = '#822507'; // Iron rich rust
        for (let i = 0; i < 35; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const r = 8 + Math.random() * 24;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // Ice caps
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(canvas.width / 2, 0, 25, 0, Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height, 20, Math.PI, 0);
        ctx.fill();
    } else if (key === 'jupiter') {
        // Turbulent multi-colored storm bands
        const bandColors = ['#7c5030', '#c29267', '#d8a97b', '#f6dcbf', '#a76f44', '#f1f1eb'];
        let y = 0;
        while (y < canvas.height) {
            const h = 4 + Math.random() * 20;
            ctx.fillStyle = bandColors[Math.floor(Math.random() * bandColors.length)];
            ctx.fillRect(0, y, canvas.width, h);
            
            // Add horizontal micro-noise/storms
            ctx.fillStyle = 'rgba(255,255,255,0.06)';
            for (let i = 0; i < 6; i++) {
                ctx.fillRect(Math.random() * canvas.width, y + Math.random() * h, 30 + Math.random() * 70, 1.5);
            }
            y += h;
        }
        
        // The Great Red Spot
        const spotX = 300;
        const spotY = 175;
        const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 22);
        spotGrad.addColorStop(0, '#8c2424');
        spotGrad.addColorStop(0.6, '#cc4545');
        spotGrad.addColorStop(1, 'rgba(216, 169, 123, 0)');
        
        ctx.fillStyle = spotGrad;
        ctx.beginPath();
        ctx.ellipse(spotX, spotY, 26, 13, 0, 0, Math.PI * 2);
        ctx.fill();
    } else if (key === 'saturn') {
        // Golden/Amber cloud decks
        const colors = ['#eed7a1', '#e9c46a', '#dca94d', '#c69539', '#e8cca0'];
        let y = 0;
        while (y < canvas.height) {
            const h = 5 + Math.random() * 18;
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillRect(0, y, canvas.width, h);
            y += h;
        }
    } else if (key === 'uranus') {
        // Pastel ice layers
        const colors = ['#7dd4ce', '#83c5be', '#9cece5', '#6fb7b0'];
        let y = 0;
        while (y < canvas.height) {
            const h = 8 + Math.random() * 28;
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillRect(0, y, canvas.width, h);
            y += h;
        }
    } else if (key === 'neptune') {
        // Deep methane blue & storm features
        const colors = ['#1d5b8c', '#1b709a', '#1482a5', '#164870', '#2a9bbd'];
        let y = 0;
        while (y < canvas.height) {
            const h = 8 + Math.random() * 32;
            ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillRect(0, y, canvas.width, h);
            y += h;
        }
        // Bright blue winds
        ctx.fillStyle = 'rgba(150, 225, 255, 0.35)';
        for (let i = 0; i < 12; i++) {
            const cx = Math.random() * canvas.width;
            const cy = Math.random() * canvas.height;
            ctx.beginPath();
            ctx.ellipse(cx, cy, 25 + Math.random() * 45, 2.5 + Math.random() * 5, Math.PI / 20, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
}

// Concentric ring texture for Saturn
function createSaturnRingsTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw concentric ring bands
    for (let r = 120; r < 246; r++) {
        let alpha = 0.2;
        let color = '#e9c46a';
        const norm = (r - 120) / 126; // 0.0 to 1.0
        
        // Cassini Division (around 0.6 to 0.66)
        if (norm > 0.58 && norm < 0.64) {
            alpha = 0.01;
        } else if (norm > 0.88 && norm < 0.91) {
            alpha = 0.02; // Encke Gap
        } else {
            const noise = Math.sin(r * 0.9) * 0.08;
            alpha = 0.16 + noise + (Math.sin(r * 0.04) * 0.18);
            if (norm < 0.25) color = '#cba170';
            else if (norm > 0.75) color = '#f2bf8c';
        }
        
        ctx.strokeStyle = hexToRgba(color, alpha);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}

// Circular particle texture for soft stars
function createStarTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    
    return new THREE.CanvasTexture(canvas);
}

// ==========================================
// Initialization
// ==========================================
function init() {
    const container = document.getElementById('canvas-container');
    
    // Scene
    scene = new THREE.Scene();
    
    // Camera
    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1500);
    camera.position.set(0, 80, 180);
    
    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    
    // Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 600;
    controls.minDistance = 6;
    
    // Ambient light (base illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.08); // Starts very realistic (dim)
    ambientLight.name = 'ambient';
    scene.add(ambientLight);
    
    // Point light (Sun's light)
    const pointLight = new THREE.PointLight(0xffffff, 3.5, 450, 0.5); // (color, intensity, distance, decay)
    pointLight.position.set(0, 0, 0);
    pointLight.castShadow = true;
    pointLight.shadow.mapSize.width = 1024;
    pointLight.shadow.mapSize.height = 1024;
    pointLight.name = 'point';
    scene.add(pointLight);
    
    // Create systems
    createStarfield();
    buildSolarSystem();
    createAsteroidBelt();
    setupUI();
    
    // Initial UI selection
    showInfo('sun');
    
    // Resize handler
    window.addEventListener('resize', onWindowResize);
    
    // Start loop
    clock.getDelta(); // reset clock
    animate();
}

// ==========================================
// Starfield System
// ==========================================
function createStarfield() {
    const count = 3500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
        // Random points on a sphere shell
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 380 + Math.random() * 150; // between 380 and 530 units
        
        positions[i*3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i*3+2] = r * Math.cos(phi);
        
        // Varied color/brightness
        const colorVal = 0.65 + Math.random() * 0.35;
        colors[i*3] = colorVal;
        colors[i*3+1] = colorVal;
        colors[i*3+2] = colorVal + (Math.random() * 0.15); // subtle blue shift
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const starTexture = createStarTexture();
    const material = new THREE.PointsMaterial({
        size: 1.4,
        map: starTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true,
        depthWrite: false
    });
    
    starfield = new THREE.Points(geometry, material);
    scene.add(starfield);
}

// ==========================================
// Asteroid Belt System
// ==========================================
function createAsteroidBelt() {
    const count = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
        // Random angle
        const theta = Math.random() * Math.PI * 2;
        // Placed between Mars (60) and Jupiter (78)
        const r = 66 + Math.random() * 6.5; 
        
        positions[i*3] = Math.cos(theta) * r;
        positions[i*3+1] = (Math.random() - 0.5) * 1.5; // slight vertical height spread
        positions[i*3+2] = Math.sin(theta) * r;
        
        // Charcoal, stone grey colors
        const brightness = 0.3 + Math.random() * 0.25;
        colors[i*3] = brightness;
        colors[i*3+1] = brightness * 0.95; // slightly warm grey
        colors[i*3+2] = brightness * 0.9;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const asteroidTex = createAsteroidTexture();
    const material = new THREE.PointsMaterial({
        size: 0.9,
        map: asteroidTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
        depthWrite: false
    });
    
    asteroidBelt = new THREE.Points(geometry, material);
    scene.add(asteroidBelt);
}

function createAsteroidTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, 16, 16);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    
    // Draw an irregular rock silhouette
    ctx.moveTo(8, 1);
    ctx.lineTo(13, 3);
    ctx.lineTo(15, 8);
    ctx.lineTo(12, 14);
    ctx.lineTo(7, 15);
    ctx.lineTo(2, 11);
    ctx.lineTo(1, 6);
    ctx.lineTo(4, 3);
    
    ctx.closePath();
    ctx.fill();
    return new THREE.CanvasTexture(canvas);
}

// ==========================================
// Build Solar System
// ==========================================
function buildSolarSystem() {
    for (const key in celestialData) {
        const data = celestialData[key];
        
        // 1. Group to manage orbital positions and inclinations
        const group = new THREE.Group();
        group.name = `${key}_orbit_group`;
        scene.add(group);
        
        // Apply inclination tilt on the orbital group
        const incRad = (data.inclination * Math.PI) / 180;
        group.rotation.x = incRad;
        
        // 2. Geometry & Texture
        const geometry = new THREE.SphereGeometry(data.radius, 48, 48);
        const texture = createProceduralTexture(key, data.color);
        
        let material;
        if (key === 'sun') {
            // Sun glows organically, does not need ambient shadowing
            material = new THREE.MeshBasicMaterial({
                map: texture
            });
        } else {
            // Planets react to light realistically
            material = new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.75,
                metalness: 0.1
            });
        }
        
        // 3. System Container for Planet Tilt & Rotation
        // (Allows us to tilt the planet axis without messing with its orbital path)
        const system = new THREE.Group();
        system.rotation.z = -data.tilt; // apply axial tilt
        group.add(system);
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        system.add(mesh);
        
        // Set initial local coordinate distance along orbital plane
        system.position.x = data.distance;
        
        // Save references
        celestialObjects[key] = {
            group: group,   // orbital group
            system: system, // planet container (holds mesh & moons/rings)
            mesh: mesh,     // actual sphere mesh
            theta: Math.random() * Math.PI * 2, // randomized starting angle
            speed: data.speed,
            axialSpeed: data.axialSpeed,
            radius: data.radius,
            distance: data.distance
        };
        
        // 4. Special visual accessories
        // --- Sun Glow Aura ---
        if (key === 'sun') {
            const glowGeo = new THREE.SphereGeometry(data.radius * 1.15, 32, 32);
            const glowMat = new THREE.MeshBasicMaterial({
                color: 0xffaa00,
                transparent: true,
                opacity: 0.15,
                side: THREE.BackSide
            });
            const glowMesh = new THREE.Mesh(glowGeo, glowMat);
            glowMesh.name = 'sunGlow';
            system.add(glowMesh);
        }
        
        // --- Earth Moon ---
        if (key === 'earth') {
            const moonGeo = new THREE.SphereGeometry(data.radius * 0.22, 16, 16);
            const moonMat = new THREE.MeshStandardMaterial({
                color: '#9e9e9e',
                roughness: 0.8
            });
            const moonMesh = new THREE.Mesh(moonGeo, moonMat);
            moonMesh.castShadow = true;
            moonMesh.receiveShadow = true;
            
            // Put Moon in its own group centered at Earth
            const moonGroup = new THREE.Group();
            moonGroup.name = 'moon_group';
            moonMesh.position.x = data.radius * 1.8; // distance relative to Earth radius
            moonGroup.add(moonMesh);
            system.add(moonGroup);
            
            celestialObjects[key].moon = moonGroup;
            celestialObjects[key].moonTheta = 0;
        }
        
        // --- Saturn's Rings ---
        if (key === 'saturn') {
            // Rings scale dynamically relative to Saturn's radius
            const ringGeo = new THREE.RingGeometry(data.radius * 1.35, data.radius * 2.4, 64);
            const ringTex = createSaturnRingsTexture();
            const ringMat = new THREE.MeshStandardMaterial({
                map: ringTex,
                side: THREE.DoubleSide,
                transparent: true,
                roughness: 0.9,
                opacity: 0.8
            });
            
            const ringMesh = new THREE.Mesh(ringGeo, ringMat);
            
            // Align ring geometry flat along X-Z plane
            ringMesh.rotation.x = Math.PI / 2;
            ringMesh.receiveShadow = true;
            ringMesh.castShadow = true;
            system.add(ringMesh);
        }
        
        // 5. Draw Orbit lines in the global space
        if (key !== 'sun') {
            const orbit = createOrbitPath(data.distance, data.color, data.inclination);
            scene.add(orbit);
            orbitLines.push(orbit);
        }
    }
}

function createOrbitPath(distance, colorHex, inclinationDegree) {
    const points = [];
    const segments = 128;
    const incRad = (inclinationDegree * Math.PI) / 180;
    
    for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const x = Math.cos(theta) * distance;
        const z = Math.sin(theta) * distance;
        // Apply inclination formula
        const y = Math.sin(theta) * distance * Math.sin(incRad);
        points.push(new THREE.Vector3(x, y, z));
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.18,
        depthWrite: false
    });
    
    return new THREE.LineLoop(geometry, material);
}

// ==========================================
// Raycasting Click-to-Focus Planet
// ==========================================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let startX = 0, startY = 0;

window.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
});

window.addEventListener('mouseup', (e) => {
    // Only detect clicks that didn't drag the view
    const diffX = Math.abs(e.clientX - startX);
    const diffY = Math.abs(e.clientY - startY);
    
    if (diffX < 5 && diffY < 5) {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycastClick();
    }
});

// Touch support
window.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }
});

window.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 1) {
        const diffX = Math.abs(e.changedTouches[0].clientX - startX);
        const diffY = Math.abs(e.changedTouches[0].clientY - startY);
        
        if (diffX < 5 && diffY < 5) {
            mouse.x = (e.changedTouches[0].clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.changedTouches[0].clientY / window.innerHeight) * 2 + 1;
            raycastClick();
        }
    }
});

function raycastClick() {
    raycaster.setFromCamera(mouse, camera);
    
    // Collect sphere planet meshes for intersection target
    const targets = [];
    const meshMap = new Map(); // maps mesh uuid to celestial key
    
    for (const key in celestialObjects) {
        const mesh = celestialObjects[key].mesh;
        targets.push(mesh);
        meshMap.set(mesh.uuid, key);
    }
    
    const intersects = raycaster.intersectObjects(targets);
    if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const key = meshMap.get(hitMesh.uuid);
        if (key) {
            focusOn(key);
            
            // Dynamic UI hint fade-out
            const instructions = document.getElementById('instructions');
            if (instructions) {
                instructions.style.opacity = '0';
                setTimeout(() => instructions.remove(), 1000);
            }
        }
    }
}

// ==========================================
// Navigation & Focus Handlers
// ==========================================
function focusOn(key) {
    if (!celestialData[key]) return;
    
    focusedKey = key;
    
    // Update navigation active states
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.planet === key) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Populate stats card details
    showInfo(key);
    
    // Get target coordinate position of the celestial body
    const targetObj = celestialObjects[key];
    const worldPosition = new THREE.Vector3();
    targetObj.mesh.getWorldPosition(worldPosition);
    
    // Position camera at comfortable orbit inspection offset
    const inspectDistance = targetObj.radius * 3.8;
    targetCameraPos.copy(worldPosition).add(new THREE.Vector3(inspectDistance, inspectDistance * 0.5, inspectDistance));
    targetControlsTarget.copy(worldPosition);
    
    isCameraLerping = true;
}

function showInfo(key) {
    const data = celestialData[key];
    const panel = document.getElementById('info-panel');
    
    document.getElementById('info-type').innerText = data.type;
    document.getElementById('info-name').innerText = data.name;
    document.getElementById('info-description').innerText = data.description;
    document.getElementById('info-diameter').innerText = data.diameter;
    document.getElementById('info-distance').innerText = data.distanceText;
    document.getElementById('info-period').innerText = data.period;
    document.getElementById('info-temp').innerText = data.temp;
    document.getElementById('info-fact').innerText = data.fact;
    
    panel.classList.remove('hidden');
}

// ==========================================
// UI Binding & Controls Listeners
// ==========================================
function setupUI() {
    // Play/Pause button
    const btnPlay = document.getElementById('btn-play-pause');
    btnPlay.addEventListener('click', () => {
        isPaused = !isPaused;
        if (isPaused) {
            btnPlay.innerHTML = '<span class="icon">▶</span> <span class="label">Play</span>';
            btnPlay.classList.replace('btn-primary', 'btn-secondary');
        } else {
            btnPlay.innerHTML = '<span class="icon">⏸</span> <span class="label">Pause</span>';
            btnPlay.classList.replace('btn-secondary', 'btn-primary');
        }
    });
    
    // Reset Camera button
    document.getElementById('btn-reset').addEventListener('click', () => {
        focusedKey = null;
        isCameraLerping = true;
        targetCameraPos.set(0, 80, 180);
        targetControlsTarget.set(0, 0, 0);
        
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('btn-close-info').click();
    });
    
    // Close Info Panel button
    document.getElementById('btn-close-info').addEventListener('click', () => {
        document.getElementById('info-panel').classList.add('hidden');
        focusedKey = null;
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    });
    
    // Speed Slider
    const sliderSpeed = document.getElementById('slider-speed');
    const speedValText = document.getElementById('speed-val');
    sliderSpeed.addEventListener('input', (e) => {
        simulationSpeed = parseFloat(e.target.value);
        speedValText.innerText = `${simulationSpeed.toFixed(1)}x`;
    });
    
    // Orbits Toggle checkbox
    document.getElementById('chk-orbits').addEventListener('change', (e) => {
        orbitLines.forEach(line => line.visible = e.target.checked);
    });
    
    // Starfield Toggle checkbox
    document.getElementById('chk-stars').addEventListener('change', (e) => {
        starfield.visible = e.target.checked;
    });
    
    // Asteroid Belt Toggle checkbox
    document.getElementById('chk-asteroids').addEventListener('change', (e) => {
        if (asteroidBelt) asteroidBelt.visible = e.target.checked;
    });
    
    // Realistic Lighting Toggle checkbox
    document.getElementById('chk-lighting').addEventListener('change', (e) => {
        const ambient = scene.getObjectByName('ambient');
        const point = scene.getObjectByName('point');
        if (e.target.checked) {
            // High contrast, realistic shadows
            ambient.intensity = 0.08;
            point.intensity = 3.5;
        } else {
            // Balanced, details on shadowed areas clearly visible
            ambient.intensity = 0.65;
            point.intensity = 1.8;
        }
    });
    
    // Planet Selection Buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = e.currentTarget.dataset.planet;
            focusOn(key);
            
            // Fade-out dynamic instructions on manual navigation
            const instructions = document.getElementById('instructions');
            if (instructions) {
                instructions.style.opacity = '0';
                setTimeout(() => instructions.remove(), 1000);
            }
        });
    });
}

// ==========================================
// Window Resize Helper
// ==========================================
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ==========================================
// Rendering Loop & Animation
// ==========================================
function animate() {
    requestAnimationFrame(animate);
    
    // Delta time tracking
    const deltaTime = clock.getDelta();
    const activeMultiplier = isPaused ? 0 : simulationSpeed;
    
    // Update planetary orbital positions and spins
    for (const key in celestialObjects) {
        const obj = celestialObjects[key];
        
        // 1. Orbital Revolution
        if (key !== 'sun' && activeMultiplier > 0) {
            // Advance orbital position
            obj.theta += obj.speed * deltaTime * activeMultiplier * 1.5;
            
            // Update local positioning along inclination plane
            // Note: Since group is tilted, placing mesh directly on local X coordinate 
            // naturally tilts its orbital plane in world coordinates!
            obj.system.position.x = Math.cos(obj.theta) * obj.distance;
            obj.system.position.z = Math.sin(obj.theta) * obj.distance;
        }
        
        // 2. Axial Spin Rotation
        obj.mesh.rotation.y += obj.axialSpeed * deltaTime * activeMultiplier;
        
        // 3. Custom Micro-Animations
        if (key === 'sun') {
            // Animate plasma flow texture
            obj.mesh.material.map.offset.x += 0.02 * deltaTime;
            
            // Pulse the sun's outer corona aura
            const sunGlow = obj.system.getObjectByName('sunGlow');
            if (sunGlow) {
                const pulse = 1.0 + Math.sin(clock.getElapsedTime() * 1.5) * 0.02;
                sunGlow.scale.setScalar(pulse);
            }
        }
        
        if (key === 'earth' && obj.moon && activeMultiplier > 0) {
            // Orbit moon around Earth
            obj.moonTheta += 0.05 * deltaTime * activeMultiplier;
            obj.moon.position.x = Math.cos(obj.moonTheta) * (obj.radius * 1.8);
            obj.moon.position.z = Math.sin(obj.moonTheta) * (obj.radius * 1.8);
            obj.moon.rotation.y += 0.01 * deltaTime; // moon axial rotation
        }
    }
    
    // Orbit Asteroid Belt
    if (asteroidBelt && activeMultiplier > 0) {
        asteroidBelt.rotation.y += 0.0055 * deltaTime * activeMultiplier;
    }
    
    // Smoothly handle camera movement if focusing
    if (isCameraLerping) {
        if (focusedKey) {
            // Track the celestial body position in motion
            const targetObj = celestialObjects[focusedKey];
            const worldPosition = new THREE.Vector3();
            targetObj.mesh.getWorldPosition(worldPosition);
            
            const inspectDistance = targetObj.radius * 3.8;
            targetCameraPos.copy(worldPosition).add(new THREE.Vector3(inspectDistance, inspectDistance * 0.5, inspectDistance));
            targetControlsTarget.copy(worldPosition);
        }
        
        camera.position.lerp(targetCameraPos, LERP_FACTOR);
        controls.target.lerp(targetControlsTarget, LERP_FACTOR);
        
        // Exit lerp when camera gets very close to the target position
        if (camera.position.distanceTo(targetCameraPos) < 0.1) {
            isCameraLerping = false;
        }
    } else if (focusedKey) {
        // Direct lock-on tracking so camera follows orbital motion
        const targetObj = celestialObjects[focusedKey];
        const worldPosition = new THREE.Vector3();
        targetObj.mesh.getWorldPosition(worldPosition);
        
        // Offset difference
        const offset = new THREE.Vector3().copy(camera.position).sub(controls.target);
        
        controls.target.copy(worldPosition);
        camera.position.copy(worldPosition).add(offset);
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// Start
init();
