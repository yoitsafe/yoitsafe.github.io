/* ==========================================================================
   ENGINEER 0001 // CONTINENTAL WIREFRAME GLOBE & ORBITAL TELEMETRY ENGINE
   ========================================================================== */

(function initContinentalGlobe() {
  const canvas = document.getElementById('globeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Continental polygon coordinates [longitude, latitude] in degrees
  const CONTINENTS = new Array(
    // North America
    new Array(
      [-168, 66], [-152, 70], [-135, 69], [-115, 74], [-85, 73], [-65, 62],
      [-55, 48], [-70, 41], [-77, 38], [-81, 25], [-90, 29], [-97, 26],
      [-92, 18], [-84, 10], [-79, 9], [-92, 15], [-105, 20], [-114, 30],
      [-122, 37], [-125, 49], [-138, 59], [-155, 58], [-168, 66]
    ),
    // South America
    new Array(
      [-78, 9], [-62, 10], [-50, 0], [-35, -6], [-38, -15], [-43, -23],
      [-53, -33], [-64, -42], [-68, -54], [-74, -52], [-72, -36], [-71, -18],
      [-81, -5], [-78, 9]
    ),
    // Europe
    new Array(
      [-9, 37], [-9, 43], [-2, 48], [4, 52], [9, 55], [10, 63],
, [42, 67], [55, 62], [50, 50], [38, 46], [28, 41],
, [15, 38], [12, 44], [5, 43], [-5, 36], [-9, 37]
    ),
    // Africa
    new Array(
      [-17, 15], [-13, 28], [-5, 35], [10, 37], [25, 32], [33, 31],
, [51, 11], [41, -2], [40, -15], [35, -25], [28, -33],
      [18, -34], [14, -22], [12, -6], [9, 4], [2, 6], [-8, 5], [-17, 15]
    ),
    // Asia
    new Array(, [42, 42], [52, 38], [60, 25], [72, 21], [80, 8],
, [98, 16], [103, 2], [109, 12], [121, 24], [122, 32],
, [135, 35], [141, 43], [140, 54], [160, 58], [178, 66],
, [105, 76], [70, 72], [55, 62], [50, 50], [38, 46], [28, 41]
    ),
    // Australia
    new Array(
      [114, -22], [122, -14], [131, -12], [136, -15], [142, -11], [149, -20],
      [153, -28], [150, -37], [141, -38], [131, -32], [115, -34], [113, -26], [114, -22]
    ),
    // Greenland
    new Array(
      [-52, 60], [-44, 60], [-22, 70], [-18, 81], [-45, 83], [-68, 76], [-56, 68], [-52, 60]
    )
  );

  // Key orbital & engineering telemetry ground stations [lon, lat, label]
  const NODES = new Array(
    { lon: -77.0, lat: 38.9, label: 'DC // 38.9N' },
    { lon: -80.1, lat: 42.1, label: 'ERIE // PSU' },
    { lon: -80.6, lat: 28.5, label: 'KSC // 28.5N' },
    { lon: -95.1, lat: 29.5, label: 'JSC // HOUSTON' }
  );

  let rotLon = -78;
  const tiltLat = 18 * (Math.PI / 180);

  function project(lonDeg, latDeg, radius, cx, cy) {
    const lon = (lonDeg - rotLon) * (Math.PI / 180);
    const lat = latDeg * (Math.PI / 180);

    const x0 = radius * Math.cos(lat) * Math.sin(lon);
    const y0 = -radius * Math.sin(lat);
    const z0 = radius * Math.cos(lat) * Math.cos(lon);

    // Apply axial tilt
    const y1 = y0 * Math.cos(tiltLat) - z0 * Math.sin(tiltLat);
    const z1 = y0 * Math.sin(tiltLat) + z0 * Math.cos(tiltLat);

    return { x: cx + x0, y: cy + y1, z: z1 };
  }
  function drawFrame() {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = 128;

    ctx.clearRect(0, 0, w, h);

    // 1. Outer Radar Ring & Degree Tick Marks
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 34, 0, Math.PI * 2);
    ctx.stroke();

    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const inner = deg % 30 === 0 ? R + 22 : R + 27;
      const outer = R + 33;
      ctx.strokeStyle = deg % 30 === 0 ? 'rgba(34, 211, 238, 0.55)' : 'rgba(34, 211, 238, 0.2)';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
      ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer);
      ctx.stroke();
    }

    // 2. Sphere Atmosphere Rim
    const grad = ctx.createRadialGradient(cx - 30, cy - 30, R * 0.2, cx, cy, R);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.08)');
    grad.addColorStop(1, 'rgba(5, 7, 12, 0.92)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Latitude & Longitude Graticule (Front Hemisphere)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.12)';
    ctx.lineWidth = 0.8;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else { ctx.lineTo(p.x, p.y); }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -90; lat <= 90; lat += 6) {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else { ctx.lineTo(p.x, p.y); }
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // 4. Continental Outlines (Front Hemisphere)
    ctx.strokeStyle = '#22d3ee';
    ctx.fillStyle = 'rgba(34, 211, 238, 0.11)';
    ctx.lineWidth = 1.35;

    CONTINENTS.forEach(poly => {
      ctx.beginPath();
      let drawing = false;
      poly.forEach(([lon, lat]) => {
        const p = project(lon, lat, R, cx, cy);
        if (p.z > -4) {
          if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; }
          else { ctx.lineTo(p.x, p.y); }
        } else {
          drawing = false;
        }
      });
      ctx.stroke();
    });

    // 5. Telemetry Ground Station Beacons
    NODES.forEach(node => {
      const p = project(node.lon, node.lat, R, cx, cy);
      if (p.z > 10) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.fillText(node.label, p.x + 10, p.y + 3);
      }
    });

    // 6. Inclined LEO Satellite Orbit & Active Spacecraft Marker
    const satPhase = (rotLon * 2.2) * (Math.PI / 180);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.46);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.setLineDash(new Array(5, 5));
    ctx.beginPath();
    ctx.ellipse(0, 0, R + 42, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash(new Array());

    const sx = Math.cos(satPhase) * (R + 42);
    const sy = Math.sin(satPhase) * 42;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    rotLon += 0.22;
    if (rotLon > 180) rotLon -= 360;
    requestAnimationFrame(drawFrame);
  }

  drawFrame();
})();
