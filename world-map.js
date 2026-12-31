/* ==========================================================================
   ENGINEER 0001 // L004 REAL VECTOR COUNTRY BORDERS & ZOOM/PAN WORLD MAP
   ========================================================================== */

(function initWorldMapModule() {
  if (window.CODE_LANG_MODULES) {
    window.CODE_LANG_MODULES.push({
      id: 'L004',
      track: 'lang',
      domain: 'Languages & Hobbies',
      title: 'World Geography & Country Map',
      desc: 'Interactive vector world map with real country borders, zoom/pan, search, and pinpoint location drills.',
      learnLessons: new Array(
        {
          step: 'UNIT 01 // REAL VECTOR COUNTRY BOUNDARIES',
          title: 'Zooming & Clicking Sovereign Country Borders',
          body: 'Use your mouse wheel or the + / - buttons to zoom tightly into Europe, Central America, Africa, or Asia, and drag to pan. Hover over or click any country shape directly to inspect its name.'
        },
        {
          step: 'UNIT 02 // STRATEGIC STRAITS & GEOPOLITICAL ANCHORS',
          title: 'High-Value Coastal & Continental Reference Points',
          body: 'Anchor your mental map around major chokepoints and regional hubs: Egypt (Suez Canal), Turkey (Bosporus), Panama (Panama Canal), South Africa (Cape of Good Hope), and Japan/South Korea.'
        }
      ),
      explore: new Array(
        'Americas: Canada, United States of America, Mexico, Guatemala, Panama, Colombia, Venezuela, Peru, Brazil, Chile, Argentina.',
        'Europe: United Kingdom, Ireland, France, Spain, Portugal, Germany, Italy, Switzerland, Poland, Ukraine, Sweden, Norway, Greece.',
        'Africa & Middle East: Morocco, Algeria, Egypt, Nigeria, Ethiopia, Kenya, Democratic Republic of the Congo, South Africa, Saudi Arabia, Iran, Turkey.',
        'Asia & Oceania: Russia, Kazakhstan, India, China, Mongolia, Thailand, Vietnam, Indonesia, South Korea, Japan, Australia, New Zealand.'
      ),
      simConfig: { type: 'world_map', controls: new Array() },
      scenarios: new Array()
    });
  }
})();

let geoWorldFeatures = null;
let geoLoading = false;
let mapZoom = 1.0;
let mapPanX = 0;
let mapPanY = 0;
let mapHoveredCountry = null;
let mapSelectedCountry = null;
let mapTargetCountry = null;
let mapSearchQuery = '';
let mapFeedbackMsg = 'Hover or click any country border to inspect.';

function ensureGeoWorldData(onReady) {
  if (geoWorldFeatures) { onReady(geoWorldFeatures); return; }
  if (geoLoading) return;
  geoLoading = true;
  const url = ['https:', '', 'https://githubusercontent.com', 'holtzy', 'D3-graph-gallery', 'master', 'DATA', 'world.geojson'].join('/');
  fetch(url)
    .then(r => r.json())
    .then(data => {
      geoWorldFeatures = (data.features || []).filter(f => f.properties && f.properties.name && f.properties.name !== 'Antarctica');
      geoLoading = false;
      onReady(geoWorldFeatures);
    })
    .catch(() => { geoLoading = false; });
}
function pointInRing(px, py, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function hitTestCountry(lon, lat, features) {
  for (let i = 0; i < features.length; i++) {
    const g = features[i].geometry;
    if (!g) continue;
    if (g.type === 'Polygon') {
      if (pointInRing(lon, lat, g.coordinates[0])) return features[i].properties.name;
    } else if (g.type === 'MultiPolygon') {
      for (let p = 0; p < g.coordinates.length; p++) {
        if (pointInRing(lon, lat, g.coordinates[p][0])) return features[i].properties.name;
      }
    }
  }
  return null;
}

window.addEventListener('DOMContentLoaded', () => {
  const prevDraw = drawInteractiveSim;
  drawInteractiveSim = function(centerEl) {
    if (currentMod && currentMod.id === 'L004') {
      stopSimAnimation();
      centerEl.querySelectorAll('.sim-active-box').forEach(el => el.remove());

      const box = document.createElement('div');
      box.className = 'hud-box sim-active-box';
      box.style.width = '100%';
      box.style.maxWidth = '760px';

      const topBar = document.createElement('div');
      topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;';

      const banner = document.createElement('div');
      banner.className = 'mono';
      banner.style.cssText = 'font-size:13px;font-weight:700;color:' + (currentWsMode === 'test' ? '#fbbf24' : '#22d3ee') + ';';
      banner.textContent = 'LOADING REAL VECTOR COUNTRY BORDERS...';

      const zoomBtns = document.createElement('div');
      zoomBtns.style.cssText = 'display:flex;gap:4px;';
      const zIn = document.createElement('button'); zIn.style.padding = '4px 9px'; zIn.textContent = '+';
      const zOut = document.createElement('button'); zOut.style.padding = '4px 9px'; zOut.textContent = '−';
      const zRst = document.createElement('button'); zRst.style.cssText = 'padding:4px 8px;font-size:10px;'; zRst.textContent = mapZoom.toFixed(1) + 'x';
      zoomBtns.append(zIn, zOut, zRst);
      topBar.append(banner, zoomBtns);

      const canvas = document.createElement('canvas');
      canvas.width = 700;
      canvas.height = 360;
      canvas.style.cssText = 'width:100%;background:#050811;border:1px solid #1c2638;cursor:grab;';
      const ctx = canvas.getContext('2d');

      const searchInput = document.createElement('input');
      searchInput.type = 'text';
      searchInput.placeholder = 'Highlight country by name (e.g., Mexico, France, Japan)...';
      searchInput.value = mapSearchQuery;
      searchInput.style.cssText = 'width:100%;margin-top:10px;background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:7px 12px;font-size:12px;font-family:JetBrains Mono,monospace;';

      box.append(topBar, canvas, searchInput);
      centerEl.prepend(box);

      ensureGeoWorldData((features) => {
        if (currentWsMode === 'test' && !mapTargetCountry) {
          const major = features.filter(f => f.geometry && (f.geometry.type === 'MultiPolygon' || f.geometry.coordinates[0].length > 18));
          const pool = major.length ? major : features;
          mapTargetCountry = pool[Math.floor(Math.random() * pool.length)].properties.name;
          mapFeedbackMsg = 'CLICK COUNTRY ON MAP: ' + mapTargetCountry.toUpperCase();
        }

        const updateBanner = () => {
          if (currentWsMode === 'test') banner.textContent = mapFeedbackMsg;
          else if (mapHoveredCountry) banner.textContent = 'HOVER: ' + mapHoveredCountry.toUpperCase() + (mapSelectedCountry ? '  |  SELECTED: ' + mapSelectedCountry.toUpperCase() : '');
          else if (mapSelectedCountry) banner.textContent = 'SELECTED COUNTRY: ' + mapSelectedCountry.toUpperCase();
          else banner.textContent = 'VECTOR WORLD MAP (' + features.length + ' COUNTRIES) // SCROLL TO ZOOM, DRAG TO PAN';
        };
        updateBanner();

        const lonToX = (lon) => ((lon + 180) / 360) * 700;
        const latToY = (lat) => ((85 - lat) / 145) * 360;
        const xToLon = (x) => (x / 700) * 360 - 180;
        const yToLat = (y) => 85 - (y / 360) * 145;

        function renderGeoMap() {
          ctx.clearRect(0, 0, 700, 360);
          ctx.save();
          ctx.translate(350 + mapPanX, 180 + mapPanY);
          ctx.scale(mapZoom, mapZoom);
          ctx.translate(-350, -180);

          ctx.strokeStyle = 'rgba(34, 211, 238, 0.07)';
          ctx.lineWidth = 1 / mapZoom;
          for (let gx = 0; gx <= 700; gx += 50) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 360); ctx.stroke(); }
          for (let gy = 0; gy <= 360; gy += 45) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(700, gy); ctx.stroke(); }

          features.forEach(feat => {
            const name = feat.properties.name;
            const isSel = mapSelectedCountry === name;
            const isHov = mapHoveredCountry === name;
            const isMatch = mapSearchQuery && name.toLowerCase().includes(mapSearchQuery);

            ctx.fillStyle = isSel ? 'rgba(52, 211, 153, 0.42)'
              : isMatch ? 'rgba(251, 191, 36, 0.38)'
              : isHov ? 'rgba(34, 211, 238, 0.28)'
              : 'rgba(34, 211, 238, 0.08)';
            ctx.strokeStyle = isSel ? '#34d399' : isMatch ? '#fbbf24' : 'rgba(34, 211, 238, 0.52)';
            ctx.lineWidth = (isSel || isHov ? 1.5 : 0.85) / mapZoom;

            const polys = feat.geometry.type === 'Polygon' ? [feat.geometry.coordinates] : feat.geometry.coordinates;
            polys.forEach(poly => {
              const ring = poly[0];
              ctx.beginPath();
              ring.forEach(([lon, lat], idx) => {
                const px = lonToX(lon), py = latToY(lat);
                if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
              });
              ctx.closePath(); ctx.fill(); ctx.stroke();
            });
          });
          ctx.restore();
        }
        renderGeoMap();

        zIn.onclick = () => { mapZoom = Math.min(6.0, +(mapZoom + 0.6).toFixed(1)); zRst.textContent = mapZoom.toFixed(1) + 'x'; renderGeoMap(); };
        zOut.onclick = () => { mapZoom = Math.max(1.0, +(mapZoom - 0.6).toFixed(1)); if (mapZoom === 1) { mapPanX = 0; mapPanY = 0; } zRst.textContent = mapZoom.toFixed(1) + 'x'; renderGeoMap(); };
        zRst.onclick = () => { mapZoom = 1.0; mapPanX = 0; mapPanY = 0; zRst.textContent = '1.0x'; renderGeoMap(); };
        searchInput.oninput = (e) => { mapSearchQuery = e.target.value.trim().toLowerCase(); renderGeoMap(); };

        canvas.onwheel = (e) => {
          e.preventDefault();
          mapZoom = e.deltaY < 0 ? Math.min(6.0, +(mapZoom + 0.35).toFixed(2)) : Math.max(1.0, +(mapZoom - 0.35).toFixed(2));
          if (mapZoom === 1) { mapPanX = 0; mapPanY = 0; }
          zRst.textContent = mapZoom.toFixed(1) + 'x';
          renderGeoMap();
        };

        let dragging = false, moved = false, sx = 0, sy = 0;
        const screenToLonLat = (e) => {
          const rect = canvas.getBoundingClientRect();
          const rx = (e.clientX - rect.left) * (700 / rect.width);
          const ry = (e.clientY - rect.top) * (360 / rect.height);
          const wx = (rx - 350 - mapPanX) / mapZoom + 350;
          const wy = (ry - 180 - mapPanY) / mapZoom + 180;
          return { lon: xToLon(wx), lat: yToLat(wy) };
        };

        canvas.onmousedown = (e) => { dragging = true; moved = false; sx = e.clientX; sy = e.clientY; canvas.style.cursor = 'grabbing'; };
        canvas.onmousemove = (e) => {
          if (dragging) {
            const dx = e.clientX - sx, dy = e.clientY - sy;
            if (Math.hypot(dx, dy) > 4) moved = true;
            sx = e.clientX; sy = e.clientY;
            mapPanX += dx; mapPanY += dy;
            renderGeoMap();
            return;
          }
          const { lon, lat } = screenToLonLat(e);
          const hit = hitTestCountry(lon, lat, features);
          if (hit !== mapHoveredCountry) { mapHoveredCountry = hit; updateBanner(); renderGeoMap(); }
        };
        canvas.onmouseup = (e) => {
          dragging = false; canvas.style.cursor = 'grab';
          if (moved) return;
          const { lon, lat } = screenToLonLat(e);
          const hit = hitTestCountry(lon, lat, features);
          if (!hit) return;
          mapSelectedCountry = hit;

          if (currentWsMode === 'test' && mapTargetCountry) {
            if (hit.toLowerCase() === mapTargetCountry.toLowerCase()) {
              runStreak++; cleanRuns++;
              if (typeof logTelemetryRun === 'function') logTelemetryRun('Languages & Hobbies', 1, false, 100, runStreak);
              const pool = features.filter(f => f.properties.name !== mapTargetCountry);
              mapTargetCountry = pool[Math.floor(Math.random() * pool.length)].properties.name;
              mapFeedbackMsg = 'CORRECT! NEXT COUNTRY: ' + mapTargetCountry.toUpperCase();
            } else {
              runStreak = 0;
              mapFeedbackMsg = 'CLICKED ' + hit.toUpperCase() + ' — FIND: ' + mapTargetCountry.toUpperCase();
            }
          }
          updateBanner(); renderGeoMap();
        };
      });
      return;
    }
    prevDraw(centerEl);
  };
});
