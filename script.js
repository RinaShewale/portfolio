/**
 * ==========================================================================
 * PORTFOLIO CONFIGURATION — Edit all external URLs & contact details here
 * ==========================================================================
 */
const PORTFOLIO_CONFIG = {
  email: 'rina.shewale@example.com',
  githubUrl: 'https://github.com/your-github-username',
  linkedinUrl: 'https://linkedin.com/in/your-linkedin-username',
  // Set this to a real PDF path or external URL (e.g., './assets/Rina-Shewale-Resume.pdf')
  resumePdfUrl: '',
  projects: {
    snitch: {
      title: 'Snitch',
      category: 'E-commerce Website',
      summary:
        'A fashion-focused e-commerce web project featuring a modern shopping interface, structured apparel presentation, and responsive browsing.',
      highlights: [
        'Modern fashion storefront layout designed around clean visual hierarchy',
        'Structured product display cards for apparel browsing and discovery',
        'Responsive interface engineered for desktop, tablet, and mobile viewports',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'],
      githubUrl: 'https://github.com/your-github-username/snitch-ecommerce',
      liveDemoUrl: 'https://your-snitch-demo-url.example.com',
    },
    'ai-battle-arena': {
      title: 'AI Battle Arena',
      category: 'AI Web Application',
      summary:
        'An AI-focused web application with a modern, interactive interface built to explore prompt submission, AI model integration, and side-by-side response viewing.',
      highlights: [
        'Interactive prompt submission interface for real-time AI exploration',
        'Dual-pane response layout for comparing AI-generated outputs cleanly',
        'API-driven frontend and backend architecture connecting UI to AI workflows',
      ],
      technologies: ['React.js', 'JavaScript', 'Node.js', 'REST APIs', 'Generative AI'],
      githubUrl: 'https://github.com/your-github-username/ai-battle-arena',
      liveDemoUrl: 'https://your-ai-battle-arena-demo.example.com',
    },
  },
};

/* ==========================================================================
   Initialize App
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyPortfolioConfig();
  initSmoothScroll();
  initHeaderAndMobileNav();
  initScrollAnimations();
  initThreeNavigationStage();
  initSkillFilters();
  initProjectModal();
  initResumeModal();
  initBeyondExplorer();
  initContactSection();
});

/* ==========================================================================
   1. Populate Configurable Links
   ========================================================================== */
function applyPortfolioConfig() {
  document.querySelectorAll('.js-github-link').forEach((el) => {
    el.href = PORTFOLIO_CONFIG.githubUrl;
  });

  document.querySelectorAll('.js-linkedin-link').forEach((el) => {
    el.href = PORTFOLIO_CONFIG.linkedinUrl;
  });

  document.querySelectorAll('.js-project-github').forEach((el) => {
    const id = el.dataset.project;
    if (PORTFOLIO_CONFIG.projects[id]) {
      el.href = PORTFOLIO_CONFIG.projects[id].githubUrl;
    }
  });

  document.querySelectorAll('.js-project-demo').forEach((el) => {
    const id = el.dataset.project;
    if (PORTFOLIO_CONFIG.projects[id]) {
      el.href = PORTFOLIO_CONFIG.projects[id].liveDemoUrl;
    }
  });

  const emailEl = document.getElementById('displayEmail');
  if (emailEl) {
    emailEl.textContent = PORTFOLIO_CONFIG.email;
  }

  const resumeLink = document.getElementById('resumeDownloadLink');
  if (resumeLink) {
    if (PORTFOLIO_CONFIG.resumePdfUrl) {
      resumeLink.href = PORTFOLIO_CONFIG.resumePdfUrl;
      resumeLink.setAttribute('download', 'Rina-Shewale-Resume.pdf');
    } else {
      resumeLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Add your PDF path to PORTFOLIO_CONFIG.resumePdfUrl in script.js — or use Print Summary.');
      });
    }
  }
}

/* ==========================================================================
   2. Smooth Scrolling (Lenis + Scroll Progress)
   ========================================================================== */
let lenisInstance = null;

function initSmoothScroll() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof Lenis !== 'undefined' && !prefersReduced) {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (typeof ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', ScrollTrigger.update);
    }
  }

  // Handle all anchor links smoothly
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        scrollToTarget(targetId);
        closeMobileDrawer();
      }
    });
  });

  // Update scroll progress bar
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBar) {
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      }
    },
    { passive: true }
  );
}

function scrollToTarget(selector) {
  const el = document.querySelector(selector);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -74 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==========================================================================
   3. Header & Mobile Drawer
   ========================================================================== */
function initHeaderAndMobileNav() {
  const header = document.getElementById('siteHeader');
  const toggleBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');

  window.addEventListener(
    'scroll',
    () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      }
    },
    { passive: true }
  );

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));
    });
  }
}

function closeMobileDrawer() {
  const toggleBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (drawer && drawer.classList.contains('is-open')) {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }
}

/* ==========================================================================
   4. GSAP ScrollTrigger & Hero Animations
   ========================================================================== */
function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof gsap === 'undefined' || prefersReduced) return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.from('.reveal-hero', {
    y: 22,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.utils.toArray('.gs-reveal').forEach((elem) => {
      gsap.from(elem, {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: elem,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }
}

/* ==========================================================================
   5. Interactive 3D Object Navigation Stage (Three.js)
   - ID Card -> About Me
   - Blue Folder -> Projects
   - Smartphone -> Social Links & Resume
   - Learning Cube -> Learning Journey
   ========================================================================== */
function initThreeNavigationStage() {
  const canvas = document.getElementById('portfolio3dCanvas');
  const container = document.getElementById('threeContainer');
  const tooltipTag = document.getElementById('tooltipTag');
  const tooltipTitle = document.getElementById('tooltipTitle');
  const stageHint = document.getElementById('stageHint');
  const dockButtons = document.querySelectorAll('.dock-btn');

  if (!canvas || !container || typeof THREE === 'undefined') {
    if (stageHint) stageHint.textContent = 'Use the quick-navigation buttons below';
    setupDockFallback(dockButtons);
    return;
  }

  const scene = new THREE.Scene();

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 360;

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 0.55, 6.4);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Studio-style lighting for clean light theme
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.45);
  fillLight.position.set(-5, 2, 3);
  scene.add(fillLight);

  const objectsGroup = new THREE.Group();
  scene.add(objectsGroup);

  const interactiveItems = [];

  // Helper: Create soft shadow disc under each object
  function createShadowDisc() {
    const geo = new THREE.CircleGeometry(0.62, 32);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x141413,
      transparent: true,
      opacity: 0.07,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = -0.95;
    return mesh;
  }

  // 1) ID Card (About Me)
  const idCardGroup = new THREE.Group();
  const cardBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.32, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.05 })
  );
  const cardClip = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.12, 0.09),
    new THREE.MeshStandardMaterial({ color: 0x53524d, roughness: 0.3, metalness: 0.5 })
  );
  cardClip.position.set(0, 0.68, 0);

  const avatarBadge = new THREE.Mesh(
    new THREE.CircleGeometry(0.2, 24),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 })
  );
  avatarBadge.position.set(0, 0.2, 0.036);

  const cardLine1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.07, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x141413, roughness: 0.6 })
  );
  cardLine1.position.set(0, -0.18, 0.036);

  const cardLine2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.05, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x8b877d, roughness: 0.6 })
  );
  cardLine2.position.set(0, -0.34, 0.036);

  idCardGroup.add(cardBody, cardClip, avatarBadge, cardLine1, cardLine2, createShadowDisc());
  idCardGroup.position.set(-2.1, 0.05, 0);
  idCardGroup.userData = {
    key: 'idcard',
    tag: 'ID Card',
    title: 'About Me & Background',
    target: '#about',
    baseY: 0.05,
    baseX: -2.1,
  };
  objectsGroup.add(idCardGroup);
  interactiveItems.push(idCardGroup);

  // 2) Blue Folder (Projects)
  const folderGroup = new THREE.Group();
  const folderBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.92, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.08 })
  );
  const folderTab = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.16, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.08 })
  );
  folderTab.position.set(-0.34, 0.5, 0);

  const folderPapers = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.78, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 })
  );
  folderPapers.position.set(0, 0.08, 0.05);

  const folderFront = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.78, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.1 })
  );
  folderFront.position.set(0, -0.06, 0.12);
  folderFront.rotation.x = 0.08;

  folderGroup.add(folderBack, folderTab, folderPapers, folderFront, createShadowDisc());
  folderGroup.position.set(-0.7, 0.12, 0.2);
  folderGroup.userData = {
    key: 'folder',
    tag: 'Blue Folder',
    title: 'Featured Projects (Snitch & AI Battle Arena)',
    target: '#projects',
    baseY: 0.12,
    baseX: -0.7,
  };
  objectsGroup.add(folderGroup);
  interactiveItems.push(folderGroup);

  // 3) Smartphone (Social Links & Resume)
  const phoneGroup = new THREE.Group();
  const phoneFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 1.34, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.45 })
  );
  const phoneScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 1.2, 0.015),
    new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      emissive: 0xe0e7ff,
      emissiveIntensity: 0.35,
      roughness: 0.2,
    })
  );
  phoneScreen.position.set(0, 0, 0.04);

  const tileColors = [0x141413, 0x2563eb, 0x2f6f5e, 0x64748b];
  tileColors.forEach((col, idx) => {
    const tile = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.2, 0.015),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    const colIdx = idx % 2;
    const rowIdx = Math.floor(idx / 2);
    tile.position.set(colIdx === 0 ? -0.14 : 0.14, rowIdx === 0 ? 0.2 : -0.1, 0.052);
    phoneGroup.add(tile);
  });

  phoneGroup.add(phoneFrame, phoneScreen, createShadowDisc());
  phoneGroup.position.set(0.72, 0.08, 0.15);
  phoneGroup.userData = {
    key: 'phone',
    tag: 'Smartphone',
    title: 'Social Links, GitHub, LinkedIn & Resume',
    target: '#contact',
    baseY: 0.08,
    baseX: 0.72,
  };
  objectsGroup.add(phoneGroup);
  interactiveItems.push(phoneGroup);

  // 4) Learning Cube / Prism (Learning Journey & Experience)
  const cubeGroup = new THREE.Group();
  const outerCube = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.84, 0.84),
    new THREE.MeshStandardMaterial({ color: 0x2f6f5e, roughness: 0.35, metalness: 0.12 })
  );
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.04, 16, 48),
    new THREE.MeshStandardMaterial({ color: 0x141413, roughness: 0.3, metalness: 0.4 })
  );
  innerRing.rotation.x = Math.PI / 3;

  cubeGroup.add(outerCube, innerRing, createShadowDisc());
  cubeGroup.position.set(2.1, 0.1, 0);
  cubeGroup.userData = {
    key: 'cube',
    tag: 'Learning Cube',
    title: 'Education & Cohort Journey',
    target: '#experience',
    baseY: 0.1,
    baseX: 2.1,
  };
  objectsGroup.add(cubeGroup);
  interactiveItems.push(cubeGroup);

  // Raycasting & Mouse Parallax State
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-10, -10);
  let hoveredKey = null;
  let targetCamX = 0;
  let targetCamY = 0.55;
  let scrollProgressY = 0;

  function updateHoverFromPointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(interactiveItems, true);

    let foundGroup = null;
    if (intersects.length > 0) {
      let curr = intersects[0].object;
      while (curr && !curr.userData.key) {
        curr = curr.parent;
      }
      foundGroup = curr;
    }

    if (foundGroup && foundGroup.userData.key) {
      setActiveObject(foundGroup.userData);
      canvas.style.cursor = 'pointer';
    } else {
      hoveredKey = null;
      canvas.style.cursor = 'grab';
      targetCamX = pointer.x * 0.25;
      targetCamY = 0.55 + pointer.y * 0.15;
      dockButtons.forEach((btn) => btn.classList.remove('is-highlighted'));
    }
  }

  function setActiveObject(data) {
    hoveredKey = data.key;
    if (tooltipTag) tooltipTag.textContent = data.tag;
    if (tooltipTitle) tooltipTitle.textContent = data.title;
    targetCamX = data.baseX * 0.18;
    targetCamY = 0.62;

    dockButtons.forEach((btn) => {
      btn.classList.toggle('is-highlighted', btn.dataset.object === data.key);
    });
  }

  canvas.addEventListener('pointermove', (e) => {
    updateHoverFromPointer(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerleave', () => {
    hoveredKey = null;
    targetCamX = 0;
    targetCamY = 0.55;
    dockButtons.forEach((btn) => btn.classList.remove('is-highlighted'));
  });

  canvas.addEventListener('click', (e) => {
    updateHoverFromPointer(e.clientX, e.clientY);
    const active = interactiveItems.find((item) => item.userData.key === hoveredKey);
    if (active) {
      scrollToTarget(active.userData.target);
    }
  });

  // Connect accessible dock buttons with 3D hover & navigation
  dockButtons.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      const item = interactiveItems.find((obj) => obj.userData.key === btn.dataset.object);
      if (item) setActiveObject(item.userData);
    });
    btn.addEventListener('mouseleave', () => {
      hoveredKey = null;
      targetCamX = 0;
      targetCamY = 0.55;
      btn.classList.remove('is-highlighted');
    });
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target) scrollToTarget(target);
    });
  });

  // Scroll-triggered subtle rotation/depth transition
  window.addEventListener(
    'scroll',
    () => {
      scrollProgressY = Math.min(1, window.scrollY / 600);
    },
    { passive: true }
  );

  // Responsive resize
  const handleResize = () => {
    const newW = container.clientWidth || 500;
    const newH = container.clientHeight || 360;
    camera.aspect = newW / newH;
    // Slightly pull camera back on narrower viewports so all 4 objects stay framed
    camera.position.z = newW < 420 ? 7.6 : 6.4;
    camera.updateProjectionMatrix();
    renderer.setSize(newW, newH);
  };
  handleResize();
  window.addEventListener('resize', handleResize);

  // Animation loop
  const clock = new THREE.Clock();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    interactiveItems.forEach((item, index) => {
      const isHovered = hoveredKey === item.userData.key;
      const targetY =
        item.userData.baseY +
        (isHovered ? 0.28 : 0) +
        (prefersReduced ? 0 : Math.sin(elapsed * 1.3 + index * 1.1) * 0.06);

      item.position.y += (targetY - item.position.y) * 0.08;

      const targetScale = isHovered ? 1.12 : 1;
      item.scale.x += (targetScale - item.scale.x) * 0.1;
      item.scale.y += (targetScale - item.scale.y) * 0.1;
      item.scale.z += (targetScale - item.scale.z) * 0.1;

      if (!prefersReduced) {
        if (item.userData.key === 'cube') {
          item.rotation.y += isHovered ? 0.03 : 0.008;
          item.rotation.x = Math.sin(elapsed * 0.6) * 0.15;
        } else {
          const targetRotY = isHovered
            ? Math.sin(elapsed * 2) * 0.22
            : Math.sin(elapsed * 0.7 + index) * 0.16;
          item.rotation.y += (targetRotY - item.rotation.y) * 0.06;
        }
      }
    });

    // Subtle scroll reaction & smooth camera damping
    objectsGroup.rotation.x = scrollProgressY * 0.18;
    camera.position.x += (targetCamX - camera.position.x) * 0.06;
    camera.position.y += (targetCamY - scrollProgressY * 0.25 - camera.position.y) * 0.06;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
}

function setupDockFallback(dockButtons) {
  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      if (target) scrollToTarget(target);
    });
  });
}

/* ==========================================================================
   6. Technical Skills Filter
   ========================================================================== */
function initSkillFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.skill-card');
  const items = document.querySelectorAll('.skill-item');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        if (filter === 'all') {
          card.classList.remove('is-dimmed');
        } else {
          const stages = card.dataset.stage || '';
          card.classList.toggle('is-dimmed', !stages.includes(filter));
        }
      });

      items.forEach((item) => {
        if (filter === 'all') {
          item.classList.remove('is-hidden-item');
        } else {
          item.classList.toggle('is-hidden-item', item.dataset.itemStage !== filter);
        }
      });
    });
  });
}

/* ==========================================================================
   7. Project Detail Modal
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeProjectModal');
  const openBtns = document.querySelectorAll('.js-open-project');

  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalGithub = document.getElementById('modalGithub');
  const modalDemo = document.getElementById('modalDemo');

  function openProject(projectId) {
    const data = PORTFOLIO_CONFIG.projects[projectId];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.technologies.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalTags.appendChild(span);
    });

    modalGithub.href = data.githubUrl;
    modalDemo.href = data.liveDemoUrl;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.project));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProject);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProject();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeProject();
    }
  });
}

/* ==========================================================================
   8. Resume Preview / Download Modal
   ========================================================================== */
function initResumeModal() {
  const modal = document.getElementById('resumeModal');
  const closeBtn = document.getElementById('closeResumeModal');
  const openBtns = document.querySelectorAll('.js-open-resume');
  const printBtn = document.getElementById('printResumeBtn');

  function openResume() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openBtns.forEach((btn) => btn.addEventListener('click', openResume));
  if (closeBtn) closeBtn.addEventListener('click', closeResume);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeResume();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeResume();
    }
  });
}

/* ==========================================================================
   9. Beyond the Code Interactive Explorer
   ========================================================================== */
function initBeyondExplorer() {
  const PRINCIPLES = {
    explore: {
      kicker: 'Curiosity in Practice',
      heading: 'Exploring New Technologies',
      text: 'Technology moves fast, and I treat curiosity as a habit. Whether experimenting with Generative AI capabilities or studying how Linux, Docker, and cloud infrastructure support modern deployments, I enjoy looking beneath the surface to see how tools actually work.',
      litNodes: ['nodeAi'],
    },
    practical: {
      kicker: 'Utility Over Theory Alone',
      heading: 'Building Practical Applications',
      text: 'Concepts become clear when translated into working interfaces and structured flows. I focus on turning ideas into clean, usable web applications where thoughtful UI meets reliable backend logic.',
      litNodes: ['nodeUi', 'nodeApi'],
    },
    projects: {
      kicker: 'Iterative Discovery',
      heading: 'Learning Through Projects',
      text: 'Each project exposes real questions about state, API design, responsiveness, and edge cases. Working through those challenges step by step helps me build durable understanding rather than surface-level familiarity.',
      litNodes: ['nodeUi', 'nodeApi', 'nodeAi'],
    },
    connections: {
      kicker: 'Systems Perspective',
      heading: 'Understanding How Technologies Connect',
      text: 'A modern application is an ecosystem: a React interface communicating with Node.js and Express APIs, storing data in MongoDB, calling LLM endpoints, and running inside cloud infrastructure. Seeing the full picture makes every piece more meaningful.',
      litNodes: ['nodeUi', 'nodeApi', 'nodeAi'],
    },
    growth: {
      kicker: 'Continuous Progression',
      heading: 'Growing as a Developer',
      text: 'Through my BCS studies and cohort learning at Sheryians Coding School, I aim to stay consistent—writing cleaner code, asking better architectural questions, and steadily expanding my capabilities across full stack, AI, and cloud engineering.',
      litNodes: ['nodeApi', 'nodeAi'],
    },
  };

  const tabs = document.querySelectorAll('.beyond-tab');
  const kickerEl = document.getElementById('beyondKicker');
  const headingEl = document.getElementById('beyondHeading');
  const textEl = document.getElementById('beyondText');
  const nodes = ['nodeUi', 'nodeApi', 'nodeAi'];

  function selectPrinciple(key) {
    const data = PRINCIPLES[key];
    if (!data) return;

    tabs.forEach((tab) => {
      const active = tab.dataset.principle === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (kickerEl) kickerEl.textContent = data.kicker;
    if (headingEl) headingEl.textContent = data.heading;
    if (textEl) textEl.textContent = data.text;

    nodes.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('is-lit', data.litNodes.includes(id));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectPrinciple(tab.dataset.principle));
  });

  selectPrinciple('explore');
}

/* ==========================================================================
   10. Contact Section (Copy Email & Form Handling)
   ========================================================================== */
function initContactSection() {
  const copyBtn = document.querySelector('.js-copy-email');
  const form = document.getElementById('contactForm');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
        showToast(`Copied ${PORTFOLIO_CONFIG.email} to clipboard`);
      } catch {
        showToast(`Email: ${PORTFOLIO_CONFIG.email}`);
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please complete all fields before sending.');
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
      showToast('Opening your default email client...');
      form.reset();
    });
  }
}

/* ==========================================================================
   Toast Helper
   ========================================================================== */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3400);
}