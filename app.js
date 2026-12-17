/* ==========================================================================
   НАСТРОЙКИ ВОДИТЕЛЯ — ПОМЕНЯЙ ЗДЕСЬ НА РЕАЛЬНЫЕ ДАННЫЕ ИЛЬИ
   ========================================================================== */
const CONFIG = {
  driverName: 'Илья Вячеславович',
  carModel: 'White Haval Jolion',
  plate: 'Воронеж · White Haval Jolion',
  city: 'Воронеж · Private Chauffeur 24/7',
  telegramUsername: 'mrzamber',
  telegramPrefill: 'Илья Вячеславович, добрый день! Нужен белый Haval Jolion по Воронежу.'
};

/* ==========================================================================
   РЕЖИМЫ ФИРМЕННОЙ ШАЙБЫ КПП HAVAL JOLION (P / R / N / D)
   ========================================================================== */
const GEARS = {
  P: {
    angle: 0,
    code: 'РЕЖИМ P · ПАРКИНГ / ОЖИДАНИЕ',
    screenName: 'ОЖИДАНИЕ',
    screenSub: 'Двигатель прогрет · 21.5°C',
    cabinTitle: 'Уже стою у подъезда с прогретым салоном.',
    title: 'Уже стою у подъезда.',
    desc: 'Салон прогрет до 21.5°C, аварийка включена, зарядки Type-C и Lightning под рукой. Выходите спокойно — без суеты и бегущего счётчика.'
  },
  R: {
    angle: 90,
    code: 'РЕЖИМ R · РЕВЕРС / НОЧНОЙ ВЫВОЗ',
    screenName: 'НОЧНОЙ ВЫВОЗ',
    screenSub: 'Тихая подача к выходу',
    cabinTitle: 'Заберу из любой точки — без лишних вопросов.',
    title: 'Заберу откуда угодно.',
    desc: 'Ресторан, корпоратив или затянувшаяся встреча в 3 часа ночи. Белый Haval Jolion тихо подкатит прямо ко входу и довезёт до двери.'
  },
  N: {
    angle: 180,
    code: 'РЕЖИМ N · НЕЙТРАЛЬ / ТИШИНА',
    screenName: 'ТИШИНА',
    screenSub: 'Вакуум комфорта · Bluetooth',
    cabinTitle: 'Только ровный ход, климат и ваша музыка.',
    title: 'Вакуум комфорта.',
    desc: 'Никаких разговоров про погоду и пробки, если хочется помолчать. Мягкий ход, приглушённый свет приборки и чистый звук вашей музыки.'
  },
  D: {
    angle: 270,
    code: 'РЕЖИМ D · ДРАЙВ / ЭКСПРЕСС',
    screenName: 'ЭКСПРЕСС',
    screenSub: 'Оптимальный маршрут · 04 мин',
    cabinTitle: 'Тишина, 21.5°C и идеальный маршрут.',
    title: 'Успеем на любой рейс.',
    desc: 'Знаю каждый объезд, каждый светофор и все тихие дворы. Доставим в аэропорт, на вокзал или важную встречу раньше, чем обещает навигатор.'
  }
};

/* ==========================================================================
   APPLY CONFIG & CONTACT ACTIONS
   ========================================================================== */
function initContacts() {
  const tgUrl = `https://t.me/${CONFIG.telegramUsername}?text=${encodeURIComponent(CONFIG.telegramPrefill)}`;
  document.getElementById('cta-telegram').href = tgUrl;
  document.getElementById('cta-tg-direct').href = tgUrl;
  document.getElementById('val-tg').textContent = `@${CONFIG.telegramUsername}`;
  document.getElementById('val-plate').textContent = CONFIG.plate;
  document.getElementById('footer-city').textContent = CONFIG.city.toUpperCase();

  // Downloadable vCard (.vcf) straight into iPhone/Android contacts
  document.getElementById('cta-vcard').addEventListener('click', () => {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${CONFIG.driverName} — ${CONFIG.carModel}`,
      `N:${CONFIG.driverName};;;;`,
      `ORG:Частный экипаж (${CONFIG.carModel}, Воронеж)`,
      `ADR;TYPE=WORK:;;;Воронеж;;;Россия`,
      `URL:https://t.me/${CONFIG.telegramUsername}`,
      `NOTE:Личный водитель на белом Haval Jolion (Воронеж). Telegram: @${CONFIG.telegramUsername}`,
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ilya-White-Haval-Jolion-Voronezh.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

/* ==========================================================================
   SUBTLE MECHANICAL ROTARY CLICK SOUND (WEB AUDIO)
   ========================================================================== */
let audioCtx = null;
function playMechanicalClick() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.032);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  } catch (_) {}
}

/* ==========================================================================
   SYNCHRONIZED GEAR SELECTOR (INTERIOR HOTSPOT + DOCK + ACT III CHROME DIAL)
   ========================================================================== */
const GEAR_ORDER = ['P', 'R', 'N', 'D'];
let currentGear = 'D';

function setGear(gear, withSound = false) {
  if (!GEARS[gear]) return;
  currentGear = gear;
  const g = GEARS[gear];
  if (withSound) playMechanicalClick();

  // Act II: Haval live touchscreen + hotspot + dock
  document.getElementById('hs-letter').textContent = gear;
  document.getElementById('hs-name').textContent = g.screenName;
  document.getElementById('hs-track').textContent = g.screenSub;
  document.getElementById('hotspot-gear-letter').textContent = gear;
  document.getElementById('cabin-title').textContent = g.cabinTitle;

  // Act III: Full-size chrome rotary dial + copy
  document.getElementById('dial-knob').style.transform = `rotate(${g.angle}deg)`;
  document.getElementById('dial-letter').textContent = gear;
  document.getElementById('shifter-code').textContent = g.code;
  document.getElementById('shifter-title').textContent = g.title;
  document.getElementById('shifter-desc').textContent = g.desc;

  document.querySelectorAll('[data-gear]').forEach(el => {
    el.classList.toggle('active', el.dataset.gear === gear);
  });
}

function initGearControls() {
  document.querySelectorAll('[data-gear]').forEach(btn => {
    btn.addEventListener('click', () => setGear(btn.dataset.gear, true));
  });

  document.getElementById('hotspot-dial').addEventListener('click', () => {
    const nextIdx = (GEAR_ORDER.indexOf(currentGear) + 1) % GEAR_ORDER.length;
    setGear(GEAR_ORDER[nextIdx], true);
  });

  // Live clock on the Haval touchscreen
  const updateClock = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const el = document.getElementById('hs-time');
    if (el) el.textContent = `${hh}:${mm}`;
  };
  updateClock();
  setInterval(updateClock, 15000);
}

/* ==========================================================================
   SECRET BACKSTAGE MODAL (REARVIEW MIRROR EASTER EGG)
   ========================================================================== */
function initBackstageModal() {
  const modal = document.getElementById('backstage-modal');
  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.getElementById('hotspot-mirror').addEventListener('click', openModal);
  document.getElementById('footer-secret').addEventListener('click', openModal);
  document.getElementById('bs-close').addEventListener('click', closeModal);
  document.getElementById('backstage-backdrop').addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ==========================================================================
   PROGRESSIVE 80-FRAME SEQUENCE LOADER & SCROLL-DRIVEN CANVAS ENGINE
   ========================================================================== */
const FRAME_COUNT = 80;
const frames = new Array(FRAME_COUNT).fill(null);
const loaded = new Array(FRAME_COUNT).fill(false);

function frameUrl(idx) {
  return `assets/frames/frame_${String(idx + 1).padStart(3, '0')}.webp`;
}

function loadFrames(onFirstBatchReady) {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloader-fill');
  const status = document.getElementById('preloader-status');

  // Priority order: Frame 0, Frame 79, then every 4th frame, then remaining frames
  const order = [];
  const added = new Set();
  const push = (i) => {
    if (i >= 0 && i < FRAME_COUNT && !added.has(i)) {
      added.add(i);
      order.push(i);
    }
  };
  push(0);
  push(FRAME_COUNT - 1);
  for (let i = 0; i < FRAME_COUNT; i += 4) push(i);
  for (let i = 0; i < FRAME_COUNT; i += 2) push(i);
  for (let i = 0; i < FRAME_COUNT; i++) push(i);

  const keyTarget = 16; // Unlock site immediately after 16 key frames are ready
  let readyCount = 0;
  let unlocked = false;

  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    fill.style.width = '100%';
    status.textContent = 'ЭКИПАЖ ПОДАН · 100%';
    if (onFirstBatchReady) onFirstBatchReady();
    setTimeout(() => preloader.classList.add('done'), 180);
  };

  // Failsafe so loader never hangs on slow networks
  setTimeout(unlock, 2800);

  order.forEach((frameIdx, queuePos) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      frames[frameIdx] = img;
      loaded[frameIdx] = true;
      readyCount++;
      if (!unlocked) {
        const pct = Math.min(99, Math.round((readyCount / keyTarget) * 100));
        fill.style.width = `${pct}%`;
        status.textContent = `ПОДАЁМ ЭКИПАЖ · ${pct}%`;
        if (readyCount >= keyTarget && loaded[0]) unlock();
      }
    };
    img.onerror = () => {
      readyCount++;
      if (readyCount >= keyTarget) unlock();
    };
    // Slight stagger for non-priority frames so critical keyframes load first
    if (queuePos < keyTarget) {
      img.src = frameUrl(frameIdx);
    } else {
      setTimeout(() => { img.src = frameUrl(frameIdx); }, Math.min(600, (queuePos - keyTarget) * 6));
    }
  });
}

function getNearestLoadedFrame(idx) {
  if (loaded[idx] && frames[idx]) return frames[idx];
  for (let d = 1; d < FRAME_COUNT; d++) {
    if (idx - d >= 0 && loaded[idx - d] && frames[idx - d]) return frames[idx - d];
    if (idx + d < FRAME_COUNT && loaded[idx + d] && frames[idx + d]) return frames[idx + d];
  }
  return null;
}

/* ==========================================================================
   WINDSHIELD RAINDROP SHIMMER CANVAS (ACT II INTERIOR)
   ========================================================================== */
function initRainCanvas() {
  const canvas = document.getElementById('rain-canvas');
  const ctx = canvas.getContext('2d');
  const drops = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    len: 0.03 + Math.random() * 0.06,
    speed: 0.0012 + Math.random() * 0.0028,
    alpha: 0.12 + Math.random() * 0.25,
    r: 0.8 + Math.random() * 1.4
  }));

  function resize() {
    canvas.width = 480;
    canvas.height = 240;
  }
  resize();

  function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const d of drops) {
      d.y += d.speed;
      if (d.y > 1.08) {
        d.y = -0.08;
        d.x = Math.random();
      }
      const x = d.x * canvas.width;
      const y = d.y * canvas.height;
      const len = d.len * canvas.height;

      const grad = ctx.createLinearGradient(x, y - len, x, y);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, `rgba(235,244,255,${d.alpha})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = d.r;
      ctx.beginPath();
      ctx.moveTo(x - 1, y - len);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = `rgba(255,255,255,${d.alpha * 1.3})`;
      ctx.beginPath();
      ctx.arc(x, y, d.r * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(drawRain);
  }
  requestAnimationFrame(drawRain);
}

/* ==========================================================================
   MAIN CINEMA PARALLAX + ZOOM + INTERIOR + KINETIC ENGINE
   ========================================================================== */
function initEngine() {
  const seq = document.getElementById('act-door');
  const canvas = document.getElementById('door-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const vignette = document.getElementById('door-vignette');
  const heroOverlay = document.getElementById('hero-overlay');
  const heroLeft = document.getElementById('hero-left');
  const heroRight = document.getElementById('hero-right');
  const scrollHint = document.getElementById('scroll-hint');
  const doorCaption = document.getElementById('door-caption');
  const doorCaptionText = document.getElementById('door-caption-text');

  const interiorLayer = document.getElementById('interior-layer');
  const interiorStage = document.getElementById('interior-stage');

  const kineticTop = document.getElementById('kinetic-top');
  const kineticBot = document.getElementById('kinetic-bot');
  const editorialSection = document.getElementById('act-standard');
  const finaleSection = document.getElementById('act-book');

  const siteHeader = document.getElementById('site-header');
  const headerTelemetry = document.getElementById('header-telemetry');
  const railProgress = document.getElementById('rail-progress');
  const railDots = document.querySelectorAll('.rail-dot');

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastFrameDrawn = -1;
  let lastScaleDrawn = -1;
  let lastFxDrawn = -1;

  // Sync canvas size & exact 16:9 cover geometry for interiorStage
  function layout(force = false) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    // Ignore minor vertical-only address bar toggles on mobile Chrome/Safari to avoid scroll jitter
    if (!force && newW === vw && Math.abs(newH - vh) < 130) return;

    vw = newW;
    vh = newH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    lastFrameDrawn = -1; // force redraw after resize

    // Exact 16:9 cover calculation + 5% safety bleed for mouse parallax
    const imgAspect = 16 / 9;
    const viewAspect = vw / vh;
    let stageW, stageH;
    if (viewAspect > imgAspect) {
      stageW = vw * 1.05;
      stageH = stageW / imgAspect;
    } else {
      stageH = vh * 1.05;
      stageW = stageH * imgAspect;
    }

    // On portrait mobile screens, center around 55.5% X so mirror, Haval touchscreen & rotary dial stay dead-center
    const focusX = vw < vh ? 0.555 : 0.5;
    const rawLeft = vw * 0.5 - stageW * focusX;
    const clampedLeft = Math.min(0, Math.max(vw - stageW, rawLeft));

    interiorStage.style.width = `${stageW}px`;
    interiorStage.style.height = `${stageH}px`;
    interiorStage.style.left = `${clampedLeft}px`;
    interiorStage.style.top = `${(vh - stageH) / 2}px`;
    interiorStage.style.setProperty('--stage-w', `${stageW}px`);
  }
  layout(true);
  window.addEventListener('resize', () => layout(false));

  // Smooth spring pointer (-1..1) + optional mobile gyroscope
  let targetMX = 0, targetMY = 0;
  let mx = 0, my = 0;

  window.addEventListener('mousemove', (e) => {
    targetMX = (e.clientX / vw - 0.5) * 2;
    targetMY = (e.clientY / vh - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('deviceorientation', (e) => {
    if (e.gamma !== null && e.beta !== null) {
      targetMX = Math.max(-1, Math.min(1, e.gamma / 28));
      targetMY = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
    }
  }, { passive: true });

  // Magnetic button physics in Act IV
  const magZone = document.getElementById('magnetic-zone');
  const magBtn = document.getElementById('cta-telegram');
  magZone.addEventListener('mousemove', (e) => {
    const r = magZone.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.34;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
    magBtn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  });
  magZone.addEventListener('mouseleave', () => {
    magBtn.style.transform = 'translate3d(0, 0, 0)';
  });

  // Chapter rail jump navigation
  railDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const ch = Number(dot.dataset.chapter);
      const seqMax = seq.offsetHeight - vh;
      let targetY = 0;
      if (ch === 0) targetY = 0;
      else if (ch === 1) targetY = seq.offsetTop + seqMax * 0.88;
      else if (ch === 2) targetY = editorialSection.offsetTop;
      else if (ch === 3) targetY = finaleSection.offsetTop;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  let smoothScroll = window.scrollY;

  // Draw cover-fitted frame zoomed around normalized focal point (fx, fy) with zero black edges
  function drawFrame(img, scale, fx, fy) {
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;

    const baseScale = Math.max(cw / iw, ch / ih);
    const s = baseScale * scale;
    const dw = iw * s;
    const dh = ih * s;

    // Anchor focal point (fx, fy) toward viewport center while clamping strictly to cover bounds
    const rawDx = cw * 0.5 - dw * fx;
    const rawDy = ch * 0.5 - dh * fy;
    const dx = Math.min(0, Math.max(cw - dw, rawDx));
    const dy = Math.min(0, Math.max(ch - dh, rawDy));

    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function frameLoop() {
    mx += (targetMX - mx) * 0.075;
    my += (targetMY - my) * 0.075;
    smoothScroll += (window.scrollY - smoothScroll) * 0.14;

    const docMax = Math.max(1, document.documentElement.scrollHeight - vh);
    const totalProg = clamp(smoothScroll / docMax, 0, 1);
    railProgress.style.height = `${totalProg * 100}%`;

    // Sequence progress (0 -> 1 inside cinema-sequence)
    const seqTravel = Math.max(1, seq.offsetHeight - vh);
    const p = clamp((smoothScroll - seq.offsetTop) / seqTravel, 0, 1);

    // -----------------------------------------------------------------------
    // PHASE 1 (0.035 -> 0.50): Ilya opens white Haval Jolion rear door
    // (0.00 -> 0.035 holds crisp Frame 1 with eyes wide open against accidental touch nudges)
    // PHASE 2 (0.45 -> 0.78): Camera zooms smoothly INTO open doorway (54.5%, 52%)
    // PHASE 3 (0.66 -> 0.83): Seamless cross-zoom into back seat interior POV
    // -----------------------------------------------------------------------
    const doorT = clamp((p - 0.035) / 0.465, 0, 1);
    const frameIdx = Math.min(FRAME_COUNT - 1, Math.round(doorT * (FRAME_COUNT - 1)));

    const zoomT = easeInOutCubic(clamp((p - 0.45) / 0.33, 0, 1));
    const subtleDolly = doorT * 0.14;
    const zoomScale = 1.04 + subtleDolly + zoomT * 2.75; // 1.04 -> 1.18 -> 3.93

    // On portrait mobile screens shift focal slightly right initially so Ilya & door are both framed
    const portraitShift = vw < vh ? 0.055 * (1 - zoomT) : 0;
    const fx = 0.565 + portraitShift - zoomT * 0.02 + mx * (0.008 * (1 - zoomT * 0.7));
    const fy = 0.50 + zoomT * 0.02 + my * (0.006 * (1 - zoomT * 0.7));

    // Only redraw canvas when in view
    if (p < 0.96) {
      const img = getNearestLoadedFrame(frameIdx);
      if (img && (frameIdx !== lastFrameDrawn || Math.abs(zoomScale - lastScaleDrawn) > 0.0004 || Math.abs(fx - lastFxDrawn) > 0.0003)) {
        drawFrame(img, zoomScale, fx, fy);
        lastFrameDrawn = frameIdx;
        lastScaleDrawn = zoomScale;
        lastFxDrawn = fx;
      }
    }

    // Hero overlay fade + subtle multi-depth mouse parallax
    const heroFade = 1 - clamp(p / 0.16, 0, 1);
    heroOverlay.style.opacity = heroFade;
    heroOverlay.style.transform = `translate3d(0, ${-p * 180}px, 0)`;
    heroLeft.style.transform = `translate3d(${mx * 16}px, ${my * 10}px, 0)`;
    heroRight.style.transform = `translate3d(${mx * -14}px, ${my * 10}px, 0)`;
    scrollHint.style.opacity = 1 - clamp(p / 0.08, 0, 1);

    // Mid-scroll door caption
    const capIn = clamp((p - 0.18) / 0.12, 0, 1);
    const capOut = 1 - clamp((p - 0.52) / 0.12, 0, 1);
    const capAlpha = Math.min(capIn, capOut);
    doorCaption.style.opacity = capAlpha;
    doorCaption.style.transform = `translate3d(${mx * 8}px, ${(1 - capIn) * 18 - (1 - capOut) * 14}px, 0)`;
    doorCaptionText.textContent = p < 0.42 ? 'Дверь открывается' : 'Проходите в салон';

    // Darken vignette smoothly right as camera enters doorway
    vignette.style.opacity = 1 - clamp((p - 0.78) / 0.1, 0, 1);

    // Cross-zoom into Interior POV
    const intT = easeOutCubic(clamp((p - 0.66) / 0.17, 0, 1));
    interiorLayer.style.opacity = intT;
    interiorLayer.classList.toggle('interactive', intT > 0.65);

    if (intT > 0.001) {
      const settleScale = 1.2 - intT * 0.2; // 1.20 -> 1.00
      const panX = -mx * 14 * intT;
      const panY = -my * 9 * intT;
      interiorStage.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${settleScale})`;
    }

    // Opposing scroll-driven kinetic marquees in Act III
    const edRect = editorialSection.getBoundingClientRect();
    const edOffset = vh - edRect.top;
    if (edOffset > -300 && edRect.bottom > -300) {
      kineticTop.style.transform = `translate3d(${-120 - edOffset * 0.28}px, 0, 0)`;
      kineticBot.style.transform = `translate3d(${-360 + edOffset * 0.24}px, 0, 0)`;
    }

    // Active chapter indicator + top telemetry + crisp header contrast over light Pearl White section
    const headerY = smoothScroll + 36;
    const onLightSection = headerY >= editorialSection.offsetTop && headerY < finaleSection.offsetTop;
    siteHeader.classList.toggle('on-light', onLightSection);

    let activeChapter = 0;
    if (smoothScroll >= finaleSection.offsetTop - vh * 0.45) {
      activeChapter = 3;
      headerTelemetry.textContent = '04 / ПРЯМАЯ ЛИНИЯ';
    } else if (smoothScroll >= editorialSection.offsetTop - vh * 0.35) {
      activeChapter = 2;
      headerTelemetry.textContent = '03 / СТАНДАРТ И КПП';
    } else if (p >= 0.72) {
      activeChapter = 1;
      headerTelemetry.textContent = '02 / В САЛОНЕ';
    } else {
      activeChapter = 0;
      const pct = String(Math.round(clamp(p / 0.72, 0, 1) * 100)).padStart(2, '0');
      headerTelemetry.textContent = `01 / ПОДАЧА · ${pct}%`;
    }

    railDots.forEach((d, i) => d.classList.toggle('active', i === activeChapter));

    requestAnimationFrame(frameLoop);
  }

  requestAnimationFrame(frameLoop);
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initContacts();
  initGearControls();
  initBackstageModal();
  initRainCanvas();
  setGear('D', false);
  loadFrames();
  initEngine();
});
