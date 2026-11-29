
// =====================================================
// BEYOND EARTH
// KOUROSH - Custom Iranian Space Explorer
// Three.js Character Model
// =====================================================

export function createKourosh(THREE) {

    const root = new THREE.Group();
    root.name = "KOUROSH";

    const colors = {
        white: 0xf4f4ee,
        green: 0x079447,
        red: 0xe52d3b,
        turquoise: 0x20c9c5,
        gold: 0xf4bd48,
        dark: 0x25354b,
        blue: 0x56c9ff,
        skin: 0xe9b58e,
        black: 0x172333
    };

    function material(color, metalness = 0, roughness = 0.55) {
        return new THREE.MeshStandardMaterial({
            color,
            metalness,
            roughness
        });
    }

    const mats = {};
    for (const key in colors) {
        mats[key] = material(
            colors[key],
            key === "gold" ? 0.65 : 0.12
        );
    }

    const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x54caff,
        metalness: 0.25,
        roughness: 0.12,
        transparent: true,
        opacity: 0.48,
        transmission: 0.12,
        clearcoat: 1
    });

    function addMesh(parent, geometry, mat, x, y, z) {
        const mesh = new THREE.Mesh(geometry, mat);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
    }

    function box(parent, x, y, z, sx, sy, sz, mat) {
        const geometry = new THREE.BoxGeometry(sx, sy, sz);
        return addMesh(parent, geometry, mat, x, y, z);
    }

    function sphere(parent, x, y, z, sx, sy, sz, mat) {
        const geometry = new THREE.SphereGeometry(1, 24, 16);
        const mesh = addMesh(parent, geometry, mat, x, y, z);
        mesh.scale.set(sx, sy, sz);
        return mesh;
    }

    function capsule(parent, x, y, z, radius, length, mat) {
        const geometry = new THREE.CapsuleGeometry(
            radius,
            length,
            5,
            12
        );
        return addMesh(parent, geometry, mat, x, y, z);
    }

    // -------------------------------------------------
    // LEGS
    // -------------------------------------------------

    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.19, 0.72, 0);
    root.add(leftLeg);

    capsule(leftLeg, 0, -0.22, 0, 0.13, 0.43, mats.white);

    box(leftLeg, 0, -0.36, 0.015, 0.25, 0.12, 0.30, mats.dark);

    box(leftLeg, 0, -0.17, 0.12, 0.13, 0.10, 0.045, mats.green);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.19, 0.72, 0);
    root.add(rightLeg);

    capsule(rightLeg, 0, -0.22, 0, 0.13, 0.43, mats.white);

    box(rightLeg, 0, -0.36, 0.015, 0.25, 0.12, 0.30, mats.dark);

    box(rightLeg, 0, -0.17, 0.12, 0.13, 0.10, 0.045, mats.red);

    // -------------------------------------------------
    // BODY
    // -------------------------------------------------

    const body = new THREE.Group();
    body.position.y = 1.20;
    root.add(body);

    const torso = capsule(
        body, 0, 0.20, 0,
        0.29, 0.42, mats.white
    );
    torso.scale.set(1, 1, 0.85);

    // Green and red suit details
    box(body, -0.245, 0.20, 0.02, 0.055, 0.38, 0.36, mats.green);
    box(body, 0.245, 0.20, 0.02, 0.055, 0.38, 0.36, mats.red);

    // Chest control panel
    box(body, 0, 0.30, 0.275, 0.25, 0.19, 0.035, mats.dark);
    box(body, 0, 0.30, 0.297, 0.20, 0.13, 0.012, mats.turquoise);

    // Three-color emblem
    box(body, 0, 0.48, 0.29, 0.19, 0.035, 0.018, mats.green);
    box(body, 0, 0.445, 0.29, 0.19, 0.035, 0.018, mats.white);
    box(body, 0, 0.410, 0.29, 0.19, 0.035, 0.018, mats.red);

    // Golden belt
    box(body, 0, -0.12, 0, 0.55, 0.09, 0.38, mats.gold);

    // Shoulder details
    sphere(body, -0.32, 0.42, 0, 0.13, 0.13, 0.13, mats.green);
    sphere(body, 0.32, 0.42, 0, 0.13, 0.13, 0.13, mats.red);

    // -------------------------------------------------
    // BACKPACK
    // -------------------------------------------------

    box(body, 0, 0.27, -0.34, 0.43, 0.48, 0.24, mats.dark);

    box(body, -0.12, 0.28, -0.48, 0.10, 0.25, 0.06, mats.turquoise);
    box(body, 0.12, 0.28, -0.48, 0.10, 0.25, 0.06, mats.gold);

    box(body, 0, 0.52, -0.47, 0.24, 0.10, 0.08, mats.white);

    sphere(body, 0, 0.02, -0.49, 0.10, 0.10, 0.07, mats.blue);

    // -------------------------------------------------
    // ARMS
    // -------------------------------------------------

    function makeArm(side, color) {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.34, 0.43, 0);
        body.add(pivot);

        capsule(pivot, 0, -0.18, 0, 0.105, 0.27, mats.white);

        sphere(pivot, 0, -0.36, 0.015, 0.115, 0.105, 0.11, mats[color]);

        capsule(pivot, 0, -0.43, 0, 0.09, 0.09, mats.dark);

        return pivot;
    }

    const leftArm = makeArm(-1, "green");
    const rightArm = makeArm(1, "red");

    // -------------------------------------------------
    // HELMET
    // -------------------------------------------------

    const head = new THREE.Group();
    head.position.set(0, 0.88, 0);
    body.add(head);

    // Helmet outer shell
    sphere(head, 0, 0, 0, 0.39, 0.40, 0.37, mats.white);

    // Helmet golden ring
    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.34, 0.035, 10, 32),
        mats.gold
    );
    ring.position.z = 0.12;
    head.add(ring);

    // Blue glass visor
    sphere(head, 0, 0.015, 0.285, 0.29, 0.245, 0.105, glassMat);

    // Visor reflection
    sphere(head, -0.12, 0.12, 0.375, 0.055, 0.025, 0.012, mats.white);

    // Helmet side equipment
    sphere(head, -0.37, 0, 0, 0.09, 0.12, 0.12, mats.turquoise);
    sphere(head, 0.37, 0, 0, 0.09, 0.12, 0.12, mats.turquoise);

    // Top antenna
    box(head, 0, 0.42, 0, 0.035, 0.15, 0.035, mats.gold);
    sphere(head, 0, 0.51, 0, 0.07, 0.07, 0.07, mats.red);

    // -------------------------------------------------
    // DECORATIVE IRANIAN GEOMETRIC DETAILS
    // -------------------------------------------------

    for (let i = 0; i < 3; i++) {
        const stripe = box(
            body,
            -0.12 + i * 0.12,
            -0.03,
            0.29,
            0.035,
            0.045,
            0.025,
            mats.gold
        );
        stripe.rotation.z = Math.PI / 4;
    }

    // -------------------------------------------------
    // FINAL SETTINGS
    // -------------------------------------------------

    root.scale.setScalar(1);

    root.userData.parts = {
        leftArm,
        rightArm,
        leftLeg,
        rightLeg,
        body,
        head
    };

    root.userData.walkTime = 0;

    return root;
}

// =====================================================
// KOUROSH ANIMATION
// =====================================================

export function updateKourosh(character, delta, moving = false, running = false) {

    if (!character || !character.userData.parts) return;

    const parts = character.userData.parts;

    if (moving) {
        character.userData.walkTime += delta * (running ? 12 : 7);

        const t = character.userData.walkTime;
        const speed = running ? 0.85 : 0.48;

        parts.leftLeg.rotation.x = Math.sin(t) * speed;
        parts.rightLeg.rotation.x = Math.sin(t + Math.PI) * speed;

        parts.leftArm.rotation.x = Math.sin(t + Math.PI) * speed * 0.8;
        parts.rightArm.rotation.x = Math.sin(t) * speed * 0.8;

        parts.body.position.y = 1.20 + Math.abs(Math.sin(t * 2)) * 0.035;

    } else {
        parts.leftLeg.rotation.x = 0;
        parts.rightLeg.rotation.x = 0;

        parts.leftArm.rotation.x = 0;
        parts.rightArm.rotation.x = 0;

        parts.body.position.y = 1.20;
    }
}
