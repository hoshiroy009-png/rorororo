// 3D Animation Setup using Three.js
let scene, camera, renderer, cubes = [];

function init3D() {
    // Scene Setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    // Camera Setup
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    // Renderer Setup
    const container = document.getElementById('canvas-container');
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x8b5cf6, 1);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xec4899, 0.8);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x06b6d4, 0.6);
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // Create animated cubes
    createAnimatedCubes();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();
}

function createAnimatedCubes() {
    const geometries = [
        new THREE.BoxGeometry(1.5, 1.5, 1.5),
        new THREE.OctahedronGeometry(1),
        new THREE.TetrahedronGeometry(1.2),
        new THREE.DodecahedronGeometry(0.9),
        new THREE.IcosahedronGeometry(1.1),
    ];

    const materials = [
        new THREE.MeshPhongMaterial({
            color: 0x8b5cf6,
            emissive: 0x8b5cf6,
            emissiveIntensity: 0.3,
            shininess: 100,
        }),
        new THREE.MeshPhongMaterial({
            color: 0xec4899,
            emissive: 0xec4899,
            emissiveIntensity: 0.3,
            shininess: 100,
        }),
        new THREE.MeshPhongMaterial({
            color: 0x06b6d4,
            emissive: 0x06b6d4,
            emissiveIntensity: 0.3,
            shininess: 100,
        }),
        new THREE.MeshPhongMaterial({
            color: 0xa855f7,
            emissive: 0xa855f7,
            emissiveIntensity: 0.3,
            shininess: 100,
        }),
        new THREE.MeshPhongMaterial({
            color: 0xf43f5e,
            emissive: 0xf43f5e,
            emissiveIntensity: 0.3,
            shininess: 100,
        }),
    ];

    for (let i = 0; i < 8; i++) {
        const geometry = geometries[i % geometries.length];
        const material = materials[i % materials.length];
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 10;
        mesh.position.y = (Math.random() - 0.5) * 10;
        mesh.position.z = (Math.random() - 0.5) * 10;

        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;
        mesh.rotation.z = Math.random() * Math.PI;

        mesh.scale.set(0.5, 0.5, 0.5);

        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.01,
                y: (Math.random() - 0.5) * 0.01,
                z: (Math.random() - 0.5) * 0.01,
            },
            positionTarget: {
                x: mesh.position.x,
                y: mesh.position.y,
                z: mesh.position.z,
            },
            floatSpeed: Math.random() * 0.002 + 0.001,
            floatAmount: Math.random() * 0.02 + 0.01,
        };

        scene.add(mesh);
        cubes.push(mesh);
    }
}

function animate() {
    requestAnimationFrame(animate);

    // Animate cubes
    cubes.forEach((cube, index) => {
        cube.rotation.x += cube.userData.rotationSpeed.x;
        cube.rotation.y += cube.userData.rotationSpeed.y;
        cube.rotation.z += cube.userData.rotationSpeed.z;

        // Gentle floating animation
        const time = Date.now() * 0.001;
        cube.position.y += Math.sin(time * cube.userData.floatSpeed + index) * cube.userData.floatAmount;

        // Scale pulse animation
        const pulse = 1 + Math.sin(time * 0.002 + index) * 0.1;
        cube.scale.set(pulse * 0.5, pulse * 0.5, pulse * 0.5);
    });

    // Rotate camera slowly
    camera.position.x = Math.sin(Date.now() * 0.0001) * 3;
    camera.position.y = Math.cos(Date.now() * 0.00008) * 3;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize when page loads
window.addEventListener('load', init3D);

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
