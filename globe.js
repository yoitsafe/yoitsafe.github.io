/* ==========================================================================
   ENGINEER 0001 // CONTINENTAL WIREFRAME GLOBE & ORBITAL TELEMETRY ENGINE
   ========================================================================== */

(function initContinentalGlobe() {
  const canvas = document.getElementById('globeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const pt = (lon, lat) => new Array(lon, lat);

  const CONTINENTS = new Array(
    // North America
    new Array(
      pt(-168, 66), pt(-152, 70), pt(-135, 69), pt(-115, 74), pt(-85, 73), pt(-65, 62),
      pt(-55, 48), pt(-70, 41), pt(-77, 38), pt(-81, 25), pt(-90, 29), pt(-97, 26),
      pt(-92, 18), pt(-84, 10), pt(-79, 9), pt(-92, 15), pt(-105, 20), pt(-114, 30),
      pt(-122, 37), pt(-125, 49), pt(-138, 59), pt(-155, 58), pt(-168, 66)
    ),
    // South America
    new Array(
      pt(-78, 9), pt(-62, 10), pt(-50, 0), pt(-35, -6), pt(-38, -15), pt(-43, -23),
      pt(-53, -33), pt(-64, -42), pt(-68, -54), pt(-74, -52), pt(-72, -36), pt(-71, -18),
      pt(-81, -5), pt(-78, 9)
    ),
    // Europe
    new Array(
      pt(-9, 37), pt(-9, 43), pt(-2, 48), pt(4, 52), pt(9, 55), pt(10, 63),
      pt(24, 70), pt(42, 67), pt(55, 62), pt(50, 50), pt(38, 46), pt(28, 41),
      pt(23, 37), pt(15, 38), pt(12, 44), pt(5, 43), pt(-5, 36), pt(-9, 37)
    ),
    // Africa
    new Array(
      pt(-17, 15), pt(-13, 28), pt(-5, 35), pt(10, 37), pt(25, 32), pt(33, 31),
      pt(43, 12), pt(51, 11), pt(41, -2), pt(40, -15), pt(35, -25), pt(28, -33),
      pt(18, -34), pt(14, -22), pt(12, -6), pt(9, 4), pt(2, 6), pt(-8, 5), pt(-17, 15)
    ),
    // Asia
    new Array(
      pt(28, 41), pt(42, 42), pt(52, 38), pt(60, 25), pt(72, 21), pt(80, 8),
      pt(88, 22), pt(98, 16), pt(103, 2), pt(109, 12), pt(121, 24), pt(122, 32),
      pt(129, 35), pt(135, 35), pt(141, 43), pt(140, 54), pt(160, 58), pt(178, 66),
      pt(140, 72), pt(105, 76), pt(70, 72), pt(55, 62), pt(50, 50), pt(38, 46), pt(28, 41)
    ),
    // Australia
    new Array(
      pt(114, -22), pt(122, -14), pt(131, -12), pt(136, -15), pt(142, -11), pt(149, -20),
      pt(153, -28), pt(150, -37), pt(141, -38), pt(131, -32), pt(115, -34), pt(113, -26), pt(114, -22)
    ),
    // Greenland
    new Array(
      pt(-52, 60), pt(-44, 60), pt(-22, 70), pt(-18, 81), pt(-45, 83), pt(-68, 76), pt(-56, 68), pt(-52, 60)
    )
  );

  // Cleanly spaced global cities & orbital ground stations (offset dx/dy prevents label collisions)
  const NODES = new Array(
    { lon: -80.1, lat: 43.5, label: 'ERIE // PSU', dx: 10, dy: -6 },
    { lon: -77.0, lat: 37.5, label: 'DC // EST', dx: 10, dy: 6 },
    { lon: -97.7, lat: 30.3, label: 'AUSTIN // CST', dx: -78, dy: 14 },
    { lon: -117.2, lat: 32.7, label: 'SAN DIEGO // PST', dx: -95, dy: -6 },
    { lon: -46.6, lat: -23.5, label: 'SAO PAULO', dx: 10, dy: 4 },
    { lon: 2.3, lat: 48.9, label: 'PARIS // ESA', dx: 10, dy: -4 },
    { lon: 36.8, lat: -1.3, label: 'NAIROBI', dx: 10, dy: 4 },
    { lon: 139.7, lat: 35.7, label: 'TOKYO // JAXA', dx: 10, dy: 4 },
    { lon: 151.2, lat: -33.9, label: 'SYDNEY', dx: 10, dy: 4 }
  );
  let rotLon = -78;
  let tiltDeg = 18;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  canvas.style.cursor = 'grab';

  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotLon -= dx * 0.45;
    tiltDeg = Math.max(-65, Math.min(65, tiltDeg + dy * 0.35));
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      canvas.style.cursor = 'grab';
    }
  });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      lastX = e.touches[0].clientX;
      lastY = e.touches[0].clientY;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - lastX;
    const dy = e.touches[0].clientY - lastY;
    lastX = e.touches[0].clientX;
    lastY = e.touches[0].clientY;
    rotLon -= dx * 0.45;
    tiltDeg = Math.max(-65, Math.min(65, tiltDeg + dy * 0.35));
  }, { passive: true });

  canvas.addEventListener('touchend', () => { isDragging = false; });

  function project(lonDeg, latDeg, radius, cx, cy) {
    const lon = (lonDeg - rotLon) * (Math.PI / 180);
    const lat = latDeg * (Math.PI / 180);
    const tiltLat = tiltDeg * (Math.PI / 180);

    const x0 = radius * Math.cos(lat) * Math.sin(lon);
    const y0 = -radius * Math.sin(lat);
    const z0 = radius * Math.cos(lat) * Math.cos(lon);

    const y1 = y0 * Math.cos(tiltLat) - z0 * Math.sin(tiltLat);
    const z1 = y0 * Math.sin(tiltLat) + z0 * Math.cos(tiltLat);
    return { x: cx + x0, y: cy + y1, z: z1 };
  }

  function drawFrame() {
    const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, R = 128;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R + 34, 0, Math.PI * 2); ctx.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const inner = deg % 30 === 0 ? R + 22 : R + 27;
      ctx.strokeStyle = deg % 30 === 0 ? 'rgba(34, 211, 238, 0.55)' : 'rgba(34, 211, 238, 0.2)';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
      ctx.lineTo(cx + Math.cos(rad) * (R + 33), cy + Math.sin(rad) * (R + 33));
      ctx.stroke();
    }

    const grad = ctx.createRadialGradient(cx - 30, cy - 30, R * 0.2, cx, cy, R);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.08)');
    grad.addColorStop(1, 'rgba(5, 7, 12, 0.92)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.12)';
    ctx.lineWidth = 0.8;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; } else { ctx.lineTo(p.x, p.y); }
        } else { started = false; }
      }
      ctx.stroke();
    }

    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -90; lat <= 90; lat += 6) {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; } else { ctx.lineTo(p.x, p.y); }
        } else { started = false; }
      }
      ctx.stroke();
    }

    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.35;
    CONTINENTS.forEach(poly => {
      ctx.beginPath();
      let drawing = false;
      poly.forEach(([lon, lat]) => {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > -4) {
          if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; } else { ctx.lineTo(p.x, p.y); }
        } else { drawing = false; }
      });
      ctx.stroke();
    });

    NODES.forEach(node => {
      const p = project(node.lon, node.lat, R, cx, cy);
      if (p.z > 14) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '10.5px JetBrains Mono, monospace';
        ctx.fillText(node.label, p.x + (node.dx || 10), p.y + (node.dy || 4));
      }
    });

    const satPhase = (rotLon * 2.2) * (Math.PI / 180);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.46);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.setLineDash(new Array(5, 5));
    ctx.beginPath(); ctx.ellipse(0, 0, R + 42, 42, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash(new Array());
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(Math.cos(satPhase) * (R + 42), Math.sin(satPhase) * 42, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    if (!isDragging) {
      rotLon += 0.05;
      if (rotLon > 180) rotLon -= 360;
    }
    requestAnimationFrame(drawFrame);
  }

  drawFrame();
})();
