"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function checkWebGLSupport() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function PortfolioWorld({ worldStateRef }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || !checkWebGLSupport()) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "absolute inset-0 z-[1] block h-full w-full";
    container.appendChild(renderer.domElement);

    // Scene & Fog (0.045 smoothly separates consecutive 3D scenes along Z)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);
    scene.fog = new THREE.FogExp2(0x050510, 0.045);

    // Studio Reflection Environment (No external HDR network dependency)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 160);
    camera.position.set(isMobile ? 0 : -1.0, 0.25, 9.0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x8878ff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x9c6bff, 28, 45, 1.5);
    keyLight.position.set(4.5, 4.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x28dafa, 26, 48, 1.5);
    rimLight.position.set(-5.5, -2.5, 4);
    scene.add(rimLight);

    const travelLight = new THREE.PointLight(0x6655ff, 34, 34, 1.4);
    scene.add(travelLight);

    // Shared disposal tracking
    const disposables = [];
    const trackGeo = (geo) => {
      disposables.push(geo);
      return geo;
    };
    const trackMat = (mat) => {
      disposables.push(mat);
      return mat;
    };

    // =========================================================
    // GLOBAL STARFIELD / DATA DUST PARTICLES
    // =========================================================
    const particleCount = isMobile ? 340 : 950;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const cViolet = new THREE.Color(0x9c6bff);
    const cCyan = new THREE.Color(0x28dafa);
    const cIndigo = new THREE.Color(0x6655ff);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 34;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i3 + 2] = 10 - Math.random() * 78;

      const pick = i % 3 === 0 ? cCyan : i % 3 === 1 ? cViolet : cIndigo;
      particleColors[i3] = pick.r;
      particleColors[i3 + 1] = pick.g;
      particleColors[i3 + 2] = pick.b;
    }

    const particlesGeo = trackGeo(new THREE.BufferGeometry());
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = trackMat(
      new THREE.PointsMaterial({
        size: isMobile ? 0.08 : 0.065,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const starField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(starField);

    // =========================================================
    // SCENE 1 & 2: NEXUS CORE + MORPHING IDENTITY SHARDS
    // =========================================================
    const nexusGroup = new THREE.Group();
    const nexusBaseX = isMobile ? 0 : 1.75;
    nexusGroup.position.set(nexusBaseX, 0.05, 0);
    scene.add(nexusGroup);

    // Crystal Core
    const coreGeo = trackGeo(new THREE.IcosahedronGeometry(1.18, 1));
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x16143d,
        emissive: 0x35248a,
        emissiveIntensity: 0.34,
        metalness: 0.18,
        roughness: 0.12,
        transmission: isMobile ? 0.35 : 0.72,
        thickness: 1.3,
        ior: 1.5,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nexusGroup.add(coreMesh);

    // Inner glowing energy wireframe
    const innerWireGeo = trackGeo(new THREE.OctahedronGeometry(0.74, 0));
    const innerWireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x28dafa,
        wireframe: true,
        transparent: true,
        opacity: 0.8,
      })
    );
    const innerWireMesh = new THREE.Mesh(innerWireGeo, innerWireMat);
    nexusGroup.add(innerWireMesh);

    // Outer architectural cage
    const outerCageGeo = trackGeo(new THREE.IcosahedronGeometry(1.56, 0));
    const outerCageMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x9c6bff,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      })
    );
    const outerCageMesh = new THREE.Mesh(outerCageGeo, outerCageMat);
    nexusGroup.add(outerCageMesh);

    // Gyroscopic titanium rings
    const ringMat1 = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x9c6bff,
        emissive: 0x5c3eff,
        emissiveIntensity: 0.6,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    const ringMat2 = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x28dafa,
        emissive: 0x1094b8,
        emissiveIntensity: 0.55,
        metalness: 0.9,
        roughness: 0.18,
      })
    );

    const ring1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.15, 0.025, 16, 110)), ringMat1);
    ring1.rotation.set(Math.PI / 3.2, Math.PI / 6, 0);
    nexusGroup.add(ring1);

    const ring2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.55, 0.018, 16, 110)), ringMat2);
    ring2.rotation.set(-Math.PI / 3.5, Math.PI / 4, Math.PI / 5);
    nexusGroup.add(ring2);

    // 5 Identity Shards (docked around core in Scene 1, expand outward in Scene 2!)
    const shardTargets = [
      new THREE.Vector3(-3.3, 1.55, -3.2),
      new THREE.Vector3(2.9, 1.75, -3.8),
      new THREE.Vector3(-2.8, -1.4, -4.4),
      new THREE.Vector3(3.1, -1.25, -4.6),
      new THREE.Vector3(0.2, 2.35, -5.2),
    ];
    const shardHome = [
      new THREE.Vector3(-1.35, 0.65, 0.35),
      new THREE.Vector3(1.35, 0.65, -0.35),
      new THREE.Vector3(-1.2, -0.75, -0.35),
      new THREE.Vector3(1.2, -0.75, 0.35),
      new THREE.Vector3(0, 1.38, 0),
    ];
    const shardColors = [0x9c6bff, 0x28dafa, 0x6655ff, 0x36e2a1, 0xb894ff];
    const shardGeo = trackGeo(new THREE.OctahedronGeometry(0.32, 0));
    const shardMeshes = shardTargets.map((_, idx) => {
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x161736,
          emissive: shardColors[idx],
          emissiveIntensity: 0.72,
          metalness: 0.85,
          roughness: 0.18,
        })
      );
      const mesh = new THREE.Mesh(shardGeo, mat);
      mesh.position.copy(shardHome[idx]);
      nexusGroup.add(mesh);
      return mesh;
    });

    // =========================================================
    // SCENE 3: ORBITAL TECHNOLOGY CONSTELLATION (z = -29)
    // =========================================================
    const constellationGroup = new THREE.Group();
    constellationGroup.position.set(isMobile ? 0 : 2.2, 0.1, -29.0);
    scene.add(constellationGroup);

    const orbitConfigs = [
      { id: "backend", radius: 2.0, tiltX: 0.45, tiltZ: 0.25, color: 0x9c6bff, nodes: 4 },
      { id: "frontend", radius: 2.65, tiltX: -0.5, tiltZ: 0.42, color: 0x28dafa, nodes: 5 },
      { id: "hosting", radius: 3.35, tiltX: 0.22, tiltZ: -0.45, color: 0x36e2a1, nodes: 7 },
      { id: "databases", radius: 3.95, tiltX: -0.3, tiltZ: -0.22, color: 0x6655ff, nodes: 3 },
      { id: "auth", radius: 4.5, tiltX: 0.65, tiltZ: 0.1, color: 0xb894ff, nodes: 3 },
      { id: "tools", radius: 5.05, tiltX: -0.68, tiltZ: -0.32, color: 0x60d4d6, nodes: 8 },
    ];

    const orbitGroups = [];
    const nodeGeo = trackGeo(new THREE.SphereGeometry(0.11, 16, 16));

    orbitConfigs.forEach((cfg) => {
      const og = new THREE.Group();
      og.rotation.set(cfg.tiltX, 0, cfg.tiltZ);

      const torusMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.32,
        })
      );
      const torus = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(cfg.radius, 0.015, 10, 96)),
        torusMat
      );
      og.add(torus);

      const nodeMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.85,
          metalness: 0.6,
          roughness: 0.2,
        })
      );

      for (let n = 0; n < cfg.nodes; n++) {
        const angle = (n / cfg.nodes) * Math.PI * 2;
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.set(Math.cos(angle) * cfg.radius, Math.sin(angle) * cfg.radius, 0);
        og.add(node);
      }

      constellationGroup.add(og);
      orbitGroups.push({ id: cfg.id, group: og, torusMat, nodeMat });
    });

    // Central core for the tech constellation
    const techCoreMesh = new THREE.Mesh(
      trackGeo(new THREE.DodecahedronGeometry(0.85, 0)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x141538,
          emissive: 0x6655ff,
          emissiveIntensity: 0.65,
          metalness: 0.85,
          roughness: 0.2,
          wireframe: false,
        })
      )
    );
    constellationGroup.add(techCoreMesh);

    // =========================================================
    // SCENE 4: FLOATING 3D HOLOGRAPHIC PROJECT DISPLAY (z = -47.5)
    // =========================================================
    const showcaseGroup = new THREE.Group();
    showcaseGroup.position.set(isMobile ? 0 : 2.1, 0.1, -47.5);
    scene.add(showcaseGroup);

    // Sleek titanium chassis frame
    const bezelGeo = trackGeo(new THREE.BoxGeometry(5.6, 3.25, 0.18));
    const bezelMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x111329,
        metalness: 0.86,
        roughness: 0.22,
      })
    );
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    showcaseGroup.add(bezelMesh);

    // Neon rim border around chassis
    const rimFrameGeo = trackGeo(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.72, 3.37, 0.2)));
    const rimFrameMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x28dafa,
        transparent: true,
        opacity: 0.65,
      })
    );
    const rimFrame = new THREE.LineSegments(rimFrameGeo, rimFrameMat);
    showcaseGroup.add(rimFrame);

    // Screen surface displaying real project screenshots
    const screenGeo = trackGeo(new THREE.PlaneGeometry(5.26, 2.94));
    const screenMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
      })
    );
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.1;
    showcaseGroup.add(screenMesh);

    // Texture Loader + Cache for project screenshots
    const textureLoader = new THREE.TextureLoader();
    const textureCache = new Map();
    let currentTextureUrl = "";

    const applyScreenTexture = (url) => {
      if (!url || url === currentTextureUrl) return;
      currentTextureUrl = url;

      if (textureCache.has(url)) {
        screenMat.map = textureCache.get(url);
        screenMat.needsUpdate = true;
        return;
      }

      textureLoader.load(
        encodeURI(url),
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          textureCache.set(url, tex);
          if (currentTextureUrl === url) {
            screenMat.map = tex;
            screenMat.needsUpdate = true;
          }
        },
        undefined,
        () => {
          // Ignore transient load errors gracefully
        }
      );
    };

    // Floating holographic accent bars around monitor
    const accentBarGeo = trackGeo(new THREE.BoxGeometry(1.15, 0.14, 0.08));
    const accentBarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1a1945,
        emissive: 0x9c6bff,
        emissiveIntensity: 0.75,
        metalness: 0.8,
        roughness: 0.2,
      })
    );
    const floatingTagTop = new THREE.Mesh(accentBarGeo, accentBarMat);
    floatingTagTop.position.set(-2.3, 1.95, 0.35);
    showcaseGroup.add(floatingTagTop);

    const floatingTagBottom = new THREE.Mesh(accentBarGeo, ringMat2);
    floatingTagBottom.position.set(2.25, -1.9, 0.35);
    showcaseGroup.add(floatingTagBottom);

    // =========================================================
    // SCENE 5: ARCHITECTURAL JOURNEY PYLONS (z = -63 to -71)
    // =========================================================
    const journeyGroup = new THREE.Group();
    scene.add(journeyGroup);

    const pylonGeo = trackGeo(new THREE.BoxGeometry(0.95, 3.6, 0.95));
    const pylonData = [
      { x: -3.2, z: -63.0, color: 0x36e2a1 },
      { x: 3.1, z: -66.5, color: 0x9c6bff },
      { x: -3.0, z: -70.0, color: 0x28dafa },
    ];
    const pylonMeshes = pylonData.map((p) => {
      const mat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x121332,
          emissive: p.color,
          emissiveIntensity: 0.38,
          metalness: 0.3,
          roughness: 0.14,
          transparent: true,
          opacity: 0.88,
        })
      );
      const mesh = new THREE.Mesh(pylonGeo, mat);
      mesh.position.set(p.x, -4, p.z);
      const edges = new THREE.LineSegments(
        trackGeo(new THREE.EdgesGeometry(pylonGeo)),
        trackMat(new THREE.LineBasicMaterial({ color: p.color, transparent: true, opacity: 0.7 }))
      );
      mesh.add(edges);
      journeyGroup.add(mesh);
      return { mesh, baseX: p.x, baseZ: p.z };
    });

    // Architectural light rail connecting the timeline
    const railPoints = [
      new THREE.Vector3(0, -1.8, -58),
      new THREE.Vector3(-1.4, -1.6, -63.0),
      new THREE.Vector3(1.4, -1.5, -66.5),
      new THREE.Vector3(-1.2, -1.4, -70.0),
      new THREE.Vector3(0, -1.3, -76),
    ];
    const railCurve = new THREE.CatmullRomCurve3(railPoints);
    const railGeo = trackGeo(new THREE.TubeGeometry(railCurve, 64, 0.03, 8, false));
    const railMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x28dafa,
        transparent: true,
        opacity: 0.55,
      })
    );
    journeyGroup.add(new THREE.Mesh(railGeo, railMat));

    // =========================================================
    // SCENE 6: SIGNAL BEACON FINALE (z = -84)
    // =========================================================
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(isMobile ? 0 : 2.1, -0.1, -84.0);
    scene.add(beaconGroup);

    const beaconSpire = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(1.1, 0)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x1e1854,
          emissive: 0x28dafa,
          emissiveIntensity: 0.55,
          metalness: 0.25,
          roughness: 0.1,
          clearcoat: 1,
        })
      )
    );
    beaconGroup.add(beaconSpire);

    const beaconHalo1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.2, 0.025, 14, 100)),
      ringMat1
    );
    beaconHalo1.rotation.x = Math.PI / 2.2;
    beaconGroup.add(beaconHalo1);

    const beaconHalo2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.95, 0.018, 14, 100)),
      ringMat2
    );
    beaconHalo2.rotation.x = Math.PI / 2.6;
    beaconHalo2.rotation.y = Math.PI / 7;
    beaconGroup.add(beaconHalo2);

    // =========================================================
    // CONTINUOUS CAMERA SPLINE PATH (6 SCENES, REVERSIBLE)
    // =========================================================
    const camPosCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(isMobile ? 0 : -1.0, 0.25, 9.0), // Scene 1: Hero
      new THREE.Vector3(isMobile ? 0 : 0.9, 0.35, -3.0), // Scene 2: About Metamorphosis
      new THREE.Vector3(isMobile ? 0 : -0.9, 0.3, -18.5), // Scene 3: Tech Constellation
      new THREE.Vector3(isMobile ? 0 : -0.9, 0.2, -37.0), // Scene 4: Projects Monitor
      new THREE.Vector3(0.0, 0.55, -55.0), // Scene 5: Journey Pylons
      new THREE.Vector3(isMobile ? 0 : -0.9, 0.2, -74.0), // Scene 6: Contact Beacon
    ]);

    const camLookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(isMobile ? 0 : 0.35, 0.05, 0),
      new THREE.Vector3(isMobile ? 0 : -0.2, 0.05, -13.0),
      new THREE.Vector3(isMobile ? 0 : 0.8, 0.05, -29.0),
      new THREE.Vector3(isMobile ? 0 : 0.8, 0.05, -47.5),
      new THREE.Vector3(0, -0.25, -66.5),
      new THREE.Vector3(isMobile ? 0 : 0.8, 0, -84.0),
    ]);

    // Preload initial texture
    if (worldStateRef.current?.activeProjectImage) {
      applyScreenTexture(worldStateRef.current.activeProjectImage);
    }

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    let smoothedProgress = 0;
    let smoothedPointerX = 0;
    let smoothedPointerY = 0;
    const tempCamPos = new THREE.Vector3();
    const tempLookAt = new THREE.Vector3();

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now * 0.001;

      const state = worldStateRef.current || {};
      const targetProgress = THREE.MathUtils.clamp(state.scrollProgress ?? 0, 0, 1);
      const targetPX = state.pointerX ?? 0;
      const targetPY = state.pointerY ?? 0;

      const damp = 1 - Math.exp(-6.5 * dt);
      smoothedProgress += (targetProgress - smoothedProgress) * damp;
      smoothedPointerX += (targetPX - smoothedPointerX) * damp;
      smoothedPointerY += (targetPY - smoothedPointerY) * damp;

      // Update screen texture if project changed
      if (state.activeProjectImage) {
        applyScreenTexture(state.activeProjectImage);
      }

      // 1. Camera continuous path + subtle mouse parallax
      camPosCurve.getPoint(smoothedProgress, tempCamPos);
      camLookCurve.getPoint(smoothedProgress, tempLookAt);

      const parallaxScale = isMobile ? 0.15 : 0.48;
      tempCamPos.x += smoothedPointerX * parallaxScale;
      tempCamPos.y += smoothedPointerY * parallaxScale * 0.6;

      camera.position.copy(tempCamPos);
      camera.lookAt(tempLookAt);

      // Travel light rides smoothly ahead of camera
      travelLight.position.set(
        tempCamPos.x * 0.4,
        tempCamPos.y + 2.2,
        tempCamPos.z - 5.5
      );

      // 2. Scene 1 & 2: Nexus Core rotation + Scroll-driven Shard Metamorphosis
      const metamorphosis = THREE.MathUtils.smoothstep(smoothedProgress, 0.08, 0.26);
      nexusGroup.position.x = THREE.MathUtils.lerp(nexusBaseX, isMobile ? 0 : -1.2, metamorphosis);
      nexusGroup.position.z = THREE.MathUtils.lerp(0, -14.5, metamorphosis);
      coreMesh.rotation.y = elapsed * 0.28 + smoothedProgress * 4.5;
      coreMesh.rotation.x = elapsed * 0.16 + smoothedPointerY * 0.25;
      const coreScale = 1 - metamorphosis * 0.55;
      coreMesh.scale.setScalar(coreScale);

      innerWireMesh.rotation.y = -elapsed * 0.42;
      innerWireMesh.rotation.z = elapsed * 0.24;
      outerCageMesh.rotation.y = elapsed * 0.14;
      outerCageMesh.scale.setScalar(1 + metamorphosis * 0.55);

      ring1.rotation.z = elapsed * 0.24 + smoothedProgress * 3;
      ring2.rotation.y = -elapsed * 0.2 + smoothedProgress * 2.4;

      shardMeshes.forEach((mesh, i) => {
        mesh.position.lerpVectors(shardHome[i], shardTargets[i], metamorphosis);
        mesh.position.y += Math.sin(elapsed * 1.4 + i * 1.2) * 0.12;
        mesh.rotation.x = elapsed * 0.55 + i;
        mesh.rotation.y = elapsed * 0.45 + i;
        mesh.scale.setScalar(0.85 + metamorphosis * 0.6);
      });

      // 3. Scene 3: Tech Constellation rotation + Active Category highlight
      constellationGroup.rotation.y = elapsed * 0.08 + smoothedPointerX * 0.2;
      techCoreMesh.rotation.x = elapsed * 0.35;
      techCoreMesh.rotation.y = elapsed * 0.45;
      const activeCat = state.activeSkillCategory || "all";

      orbitGroups.forEach((orbit, idx) => {
        const isHighlighted = activeCat === "all" || activeCat === orbit.id;
        orbit.group.rotation.z += dt * (idx % 2 === 0 ? 0.22 : -0.18) * (isHighlighted ? 1.5 : 0.7);
        const targetOpacity = isHighlighted ? (activeCat === orbit.id ? 0.85 : 0.42) : 0.12;
        orbit.torusMat.opacity += (targetOpacity - orbit.torusMat.opacity) * damp;
        orbit.nodeMat.emissiveIntensity +=
          ((isHighlighted ? 1.15 : 0.2) - orbit.nodeMat.emissiveIntensity) * damp;
        const targetScale = activeCat === orbit.id ? 1.08 : 1.0;
        orbit.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), damp);
      });

      // 4. Scene 4: Floating 3D Project Monitor subtle hover & scroll tilt
      const showcasePhase = THREE.MathUtils.smoothstep(smoothedProgress, 0.44, 0.64);
      showcaseGroup.rotation.y =
        -0.28 + showcasePhase * 0.16 + smoothedPointerX * 0.22 + Math.sin(elapsed * 0.6) * 0.04;
      showcaseGroup.rotation.x = smoothedPointerY * 0.12 + Math.cos(elapsed * 0.5) * 0.025;
      showcaseGroup.position.y = 0.1 + Math.sin(elapsed * 0.9) * 0.09;
      floatingTagTop.position.y = 1.95 + Math.sin(elapsed * 1.3) * 0.06;
      floatingTagBottom.position.y = -1.9 + Math.cos(elapsed * 1.2) * 0.06;

      // 5. Scene 5: Architectural Journey Pylons rise smoothly with scroll (reverse cleanly!)
      const journeyRise = THREE.MathUtils.smoothstep(smoothedProgress, 0.68, 0.88);
      pylonMeshes.forEach((p, idx) => {
        const localRise = THREE.MathUtils.clamp((journeyRise - idx * 0.14) * 1.4, 0, 1);
        const targetY = -3.6 + localRise * 3.4 + Math.sin(elapsed * 0.9 + idx) * 0.1;
        p.mesh.position.y += (targetY - p.mesh.position.y) * damp;
        p.mesh.rotation.y = elapsed * 0.18 + idx * 0.7;
      });

      // 6. Scene 6: Signal Beacon Finale
      beaconSpire.rotation.y = elapsed * 0.45;
      beaconSpire.position.y = Math.sin(elapsed * 1.1) * 0.12;
      beaconHalo1.rotation.z = elapsed * 0.3;
      beaconHalo2.rotation.z = -elapsed * 0.22;

      // Starfield gentle drift
      starField.rotation.z = elapsed * 0.012;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      textureCache.forEach((tex) => tex.dispose());
      textureCache.clear();
      disposables.forEach((d) => {
        if (d && typeof d.dispose === "function") d.dispose();
      });
      roomEnv.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [worldStateRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050510]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(156,107,255,0.18),transparent_48%),radial-gradient(ellipse_at_20%_75%,rgba(40,218,250,0.14),transparent_46%),radial-gradient(circle_at_50%_50%,rgba(102,85,255,0.1),transparent_65%)]" />
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 z-10 opacity-35" />
      {/* Atmospheric readability scrim over the 3D WebGL canvas so foreground typography and images stay sharp while the animated atom glows softly behind */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-[#050510]/36 max-md:bg-[#050510]/54" />
      <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(90deg,rgba(5,5,16,0.68)_0%,rgba(5,5,16,0.28)_50%,rgba(5,5,16,0.08)_100%)] max-md:bg-[radial-gradient(circle_at_50%_45%,rgba(5,5,16,0.38),rgba(5,5,16,0.78))]" />
      <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_50%,transparent_42%,rgba(5,5,16,0.68)_100%)]" />
    </div>
  );
}
