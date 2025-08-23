// Global variables
let scene, camera, renderer;
let heroScene, aboutScene, skillsScene, contactScene;
let heroObjects = [];
let skillsObjects = [];

// Initialize the portfolio
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after a delay
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
        }, 500);
    }, 2000);

    // Initialize navigation
    initNavigation();
    
    // Initialize 3D scenes
    initHeroScene();
    initAboutScene();
    initSkillsScene();
    initContactScene();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Start animation loop
    animate();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });
}

// Hero 3D Scene
function initHeroScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    // Scene setup
    heroScene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setClearColor(0x000000, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    heroScene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    heroScene.add(directionalLight);

    // Create floating geometric shapes
    const geometries = [
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.SphereGeometry(0.7, 32, 32),
        new THREE.ConeGeometry(0.7, 1.5, 8),
        new THREE.OctahedronGeometry(0.8),
        new THREE.TetrahedronGeometry(0.9)
    ];

    const materials = [
        new THREE.MeshPhongMaterial({ 
            color: 0x667eea,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        }),
        new THREE.MeshPhongMaterial({ 
            color: 0x764ba2,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        }),
        new THREE.MeshPhongMaterial({ 
            color: 0x48c6ef,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        })
    ];

    // Create multiple floating objects
    for (let i = 0; i < 15; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = materials[Math.floor(Math.random() * materials.length)];
        const mesh = new THREE.Mesh(geometry, material);

        // Random positioning
        mesh.position.x = (Math.random() - 0.5) * 20;
        mesh.position.y = (Math.random() - 0.5) * 15;
        mesh.position.z = (Math.random() - 0.5) * 10;

        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;
        mesh.rotation.z = Math.random() * Math.PI;

        // Store rotation speeds
        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            },
            floatSpeed: Math.random() * 0.02 + 0.01,
            floatOffset: Math.random() * Math.PI * 2
        };

        heroObjects.push(mesh);
        heroScene.add(mesh);
    }

    camera.position.z = 10;

    // Handle resize
    window.addEventListener('resize', () => {
        if (canvas.clientWidth && canvas.clientHeight) {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        }
    });
}

// About 3D Scene
function initAboutScene() {
    const canvas = document.getElementById('about-canvas');
    if (!canvas) return;

    aboutScene = new THREE.Scene();
    const aboutCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const aboutRenderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    aboutRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    aboutRenderer.setClearColor(0x000000, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    aboutScene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x667eea, 1, 100);
    pointLight.position.set(0, 0, 10);
    aboutScene.add(pointLight);

    // Create a DNA-like helix structure
    const helixGeometry = new THREE.BufferGeometry();
    const helixPositions = [];
    const helixColors = [];

    for (let i = 0; i < 200; i++) {
        const angle = (i / 200) * Math.PI * 8;
        const radius = 3;
        const x = Math.cos(angle) * radius;
        const y = (i / 200) * 10 - 5;
        const z = Math.sin(angle) * radius;

        helixPositions.push(x, y, z);
        
        const color = new THREE.Color();
        color.setHSL((i / 200) * 0.3 + 0.6, 1, 0.5);
        helixColors.push(color.r, color.g, color.b);
    }

    helixGeometry.setAttribute('position', new THREE.Float32BufferAttribute(helixPositions, 3));
    helixGeometry.setAttribute('color', new THREE.Float32BufferAttribute(helixColors, 3));

    const helixMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });

    const helix = new THREE.Points(helixGeometry, helixMaterial);
    aboutScene.add(helix);

    aboutCamera.position.z = 8;

    // Animation function for about scene
    function animateAbout() {
        helix.rotation.y += 0.01;
        aboutRenderer.render(aboutScene, aboutCamera);
    }

    // Store animation function
    aboutScene.userData = { animate: animateAbout };

    // Handle resize
    window.addEventListener('resize', () => {
        if (canvas.clientWidth && canvas.clientHeight) {
            aboutCamera.aspect = canvas.clientWidth / canvas.clientHeight;
            aboutCamera.updateProjectionMatrix();
            aboutRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        }
    });
}

// Skills 3D Scene
function initSkillsScene() {
    const canvas = document.getElementById('skills-canvas');
    if (!canvas) return;

    skillsScene = new THREE.Scene();
    const skillsCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const skillsRenderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    skillsRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    skillsRenderer.setClearColor(0x000000, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    skillsScene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x667eea, 1, 50);
    pointLight1.position.set(10, 10, 10);
    skillsScene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x764ba2, 1, 50);
    pointLight2.position.set(-10, -10, 10);
    skillsScene.add(pointLight2);

    // Create skill nodes (representing different technologies)
    const skills = [
        'Java', 'Spring Boot', 'AWS', 'Python', 'Docker', 'Kafka', 
        'PostgreSQL', 'MongoDB', 'Redis', 'Kubernetes'
    ];

    const nodeGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    
    skills.forEach((skill, index) => {
        const material = new THREE.MeshPhongMaterial({
            color: new THREE.Color().setHSL((index / skills.length) * 0.8 + 0.1, 0.8, 0.6),
            transparent: true,
            opacity: 0.8
        });

        const node = new THREE.Mesh(nodeGeometry, material);
        
        // Position nodes in a circle
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 4;
        node.position.x = Math.cos(angle) * radius;
        node.position.y = Math.sin(angle) * radius;
        node.position.z = (Math.random() - 0.5) * 2;

        node.userData = {
            originalPosition: node.position.clone(),
            skill: skill,
            rotationSpeed: Math.random() * 0.02 + 0.01
        };

        skillsObjects.push(node);
        skillsScene.add(node);

        // Create connections between nodes
        if (index > 0) {
            const prevNode = skillsObjects[index - 1];
            const lineGeometry = new THREE.BufferGeometry().setFromPoints([
                prevNode.position,
                node.position
            ]);
            const lineMaterial = new THREE.LineBasicMaterial({
                color: 0x667eea,
                transparent: true,
                opacity: 0.3
            });
            const line = new THREE.Line(lineGeometry, lineMaterial);
            skillsScene.add(line);
        }
    });

    skillsCamera.position.z = 8;

    // Animation function for skills scene
    function animateSkills() {
        skillsObjects.forEach((node, index) => {
            // Floating animation
            const time = Date.now() * 0.001;
            node.position.y = node.userData.originalPosition.y + Math.sin(time + index) * 0.5;
            
            // Rotation
            node.rotation.x += node.userData.rotationSpeed;
            node.rotation.y += node.userData.rotationSpeed;
        });

        skillsRenderer.render(skillsScene, skillsCamera);
    }

    // Store animation function
    skillsScene.userData = { animate: animateSkills };

    // Handle resize
    window.addEventListener('resize', () => {
        if (canvas.clientWidth && canvas.clientHeight) {
            skillsCamera.aspect = canvas.clientWidth / canvas.clientHeight;
            skillsCamera.updateProjectionMatrix();
            skillsRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        }
    });
}

// Contact 3D Scene
function initContactScene() {
    const canvas = document.getElementById('contact-canvas');
    if (!canvas) return;

    contactScene = new THREE.Scene();
    const contactCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const contactRenderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    contactRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
    contactRenderer.setClearColor(0x000000, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    contactScene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x667eea, 0.8);
    directionalLight.position.set(5, 5, 5);
    contactScene.add(directionalLight);

    // Create animated particles
    const particleCount = 100;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = [];
    const particleVelocities = [];

    for (let i = 0; i < particleCount; i++) {
        particlePositions.push(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        
        particleVelocities.push(
            (Math.random() - 0.5) * 0.02,
            (Math.random() - 0.5) * 0.02,
            (Math.random() - 0.5) * 0.02
        );
    }

    particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        color: 0x667eea,
        size: 0.05,
        transparent: true,
        opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    contactScene.add(particles);

    contactCamera.position.z = 8;

    // Animation function for contact scene
    function animateContact() {
        const positions = particles.geometry.attributes.position.array;
        
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] += particleVelocities[i / 3 * 3];
            positions[i + 1] += particleVelocities[i / 3 * 3 + 1];
            positions[i + 2] += particleVelocities[i / 3 * 3 + 2];

            // Boundary check
            if (Math.abs(positions[i]) > 5) particleVelocities[i / 3 * 3] *= -1;
            if (Math.abs(positions[i + 1]) > 5) particleVelocities[i / 3 * 3 + 1] *= -1;
            if (Math.abs(positions[i + 2]) > 5) particleVelocities[i / 3 * 3 + 2] *= -1;
        }

        particles.geometry.attributes.position.needsUpdate = true;
        particles.rotation.y += 0.005;
        
        contactRenderer.render(contactScene, contactCamera);
    }

    // Store animation function
    contactScene.userData = { animate: animateContact };

    // Handle resize
    window.addEventListener('resize', () => {
        if (canvas.clientWidth && canvas.clientHeight) {
            contactCamera.aspect = canvas.clientWidth / canvas.clientHeight;
            contactCamera.updateProjectionMatrix();
            contactRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        }
    });
}

// Main animation loop
function animate() {
    requestAnimationFrame(animate);

    // Animate hero scene
    if (heroScene && renderer) {
        const time = Date.now() * 0.001;
        
        heroObjects.forEach((obj) => {
            // Rotation
            obj.rotation.x += obj.userData.rotationSpeed.x;
            obj.rotation.y += obj.userData.rotationSpeed.y;
            obj.rotation.z += obj.userData.rotationSpeed.z;
            
            // Floating motion
            obj.position.y += Math.sin(time * obj.userData.floatSpeed + obj.userData.floatOffset) * 0.01;
        });

        renderer.render(heroScene, camera);
    }

    // Animate other scenes
    if (aboutScene && aboutScene.userData.animate) {
        aboutScene.userData.animate();
    }
    
    if (skillsScene && skillsScene.userData.animate) {
        skillsScene.userData.animate();
    }
    
    if (contactScene && contactScene.userData.animate) {
        contactScene.userData.animate();
    }
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.skill-category, .timeline-item, .stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mouse interaction for hero scene
document.addEventListener('mousemove', (event) => {
    if (camera) {
        const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
    }
});

// Add CSS animation classes
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.8s ease forwards;
    }
    
    .skill-category {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .timeline-item {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .stat {
        opacity: 0;
        transform: translateY(20px);
    }
`;
document.head.appendChild(style);
