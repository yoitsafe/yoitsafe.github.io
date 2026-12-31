/* ==========================================================================
   ENGINEER 0001 // L004 INTERACTIVE WORLD GEOGRAPHY & COUNTRY MAP TRAINER
   ========================================================================== */

(function initWorldMapModule() {
  const cNode = (name, cap, region, x, y) => ({ name, cap, region, x, y });

  const COUNTRIES = new Array(
    // North & Central America + Caribbean (14)
    cNode('Canada', 'Ottawa', 'North America', 142, 74),
    cNode('United States', 'Washington, D.C.', 'North America', 138, 118),
    cNode('Mexico', 'Mexico City', 'North America', 124, 156),
    cNode('Guatemala', 'Guatemala City', 'North America', 144, 174),
    cNode('Honduras', 'Tegucigalpa', 'North America', 154, 176),
    cNode('Nicaragua', 'Managua', 'North America', 158, 182),
    cNode('Costa Rica', 'San Jose', 'North America', 162, 188),
    cNode('Panama', 'Panama City', 'North America', 170, 192),
    cNode('Cuba', 'Havana', 'North America', 174, 158),
    cNode('Jamaica', 'Kingston', 'North America', 178, 168),
    cNode('Haiti', 'Port-au-Prince', 'North America', 188, 166),
    cNode('Dominican Republic', 'Santo Domingo', 'North America', 194, 166),
    // South America (12)
    cNode('Colombia', 'Bogota', 'South America', 192, 200),
    cNode('Venezuela', 'Caracas', 'South America', 210, 194),
    cNode('Guyana', 'Georgetown', 'South America', 224, 198),
    cNode('Suriname', 'Paramaribo', 'South America', 232, 200),
    cNode('Ecuador', 'Quito', 'South America', 184, 214),
    cNode('Peru', 'Lima', 'South America', 188, 234),
    cNode('Brazil', 'Brasilia', 'South America', 238, 238),
    cNode('Bolivia', 'Sucre', 'South America', 212, 252),
    cNode('Paraguay', 'Asuncion', 'South America', 226, 266),
    cNode('Chile', 'Santiago', 'South America', 202, 286),
    cNode('Argentina', 'Buenos Aires', 'South America', 218, 288),
    cNode('Uruguay', 'Montevideo', 'South America', 232, 286),
    // Europe (24)
    cNode('Iceland', 'Reykjavik', 'Europe', 284, 62),
    cNode('Ireland', 'Dublin', 'Europe', 304, 92),
    cNode('United Kingdom', 'London', 'Europe', 314, 94),
    cNode('Portugal', 'Lisbon', 'Europe', 304, 122),
    cNode('Spain', 'Madrid', 'Europe', 314, 122),
    cNode('France', 'Paris', 'Europe', 326, 108),
    cNode('Belgium', 'Brussels', 'Europe', 332, 100),
    cNode('Netherlands', 'Amsterdam', 'Europe', 335, 96),
    cNode('Germany', 'Berlin', 'Europe', 344, 100),
    cNode('Switzerland', 'Bern', 'Europe', 338, 112),
    cNode('Italy', 'Rome', 'Europe', 346, 120),
    cNode('Denmark', 'Copenhagen', 'Europe', 344, 88),
    cNode('Norway', 'Oslo', 'Europe', 344, 72),
    cNode('Sweden', 'Stockholm', 'Europe', 354, 72),
    cNode('Finland', 'Helsinki', 'Europe', 368, 68),
    cNode('Poland', 'Warsaw', 'Europe', 362, 100),
    cNode('Czechia', 'Prague', 'Europe', 354, 106),
    cNode('Austria', 'Vienna', 'Europe', 356, 112),
    cNode('Hungary', 'Budapest', 'Europe', 364, 114),
    cNode('Romania', 'Bucharest', 'Europe', 376, 118),
    cNode('Ukraine', 'Kyiv', 'Europe', 384, 104),
    cNode('Greece', 'Athens', 'Europe', 368, 130),
    cNode('Serbia', 'Belgrade', 'Europe', 366, 120),
    cNode('Croatia', 'Zagreb', 'Europe', 356, 118),
    // Africa (22)
    cNode('Morocco', 'Rabat', 'Africa', 310, 142),
    cNode('Algeria', 'Algiers', 'Africa', 330, 146),
    cNode('Tunisia', 'Tunis', 'Africa', 344, 140),
    cNode('Libya', 'Tripoli', 'Africa', 358, 152),
    cNode('Egypt', 'Cairo', 'Africa', 382, 152),
    cNode('Senegal', 'Dakar', 'Africa', 298, 176),
    cNode('Mali', 'Bamako', 'Africa', 320, 174),
    cNode('Ghana', 'Accra', 'Africa', 326, 190),
    cNode('Nigeria', 'Abuja', 'Africa', 344, 188),
    cNode('Cameroon', 'Yaounde', 'Africa', 354, 196),
    cNode('Sudan', 'Khartoum', 'Africa', 384, 178),
    cNode('Ethiopia', 'Addis Ababa', 'Africa', 404, 188),
    cNode('Somalia', 'Mogadishu', 'Africa', 418, 196),
    cNode('Kenya', 'Nairobi', 'Africa', 400, 206),
    cNode('Uganda', 'Kampala', 'Africa', 390, 204),
    cNode('Tanzania', 'Dodoma', 'Africa', 396, 222),
    cNode('DR Congo', 'Kinshasa', 'Africa', 368, 214),
    cNode('Angola', 'Luanda', 'Africa', 362, 236),
    cNode('Zambia', 'Lusaka', 'Africa', 380, 242),
    cNode('Mozambique', 'Maputo', 'Africa', 396, 252),
    cNode('Madagascar', 'Antananarivo', 'Africa', 418, 252),
    cNode('South Africa', 'Pretoria', 'Africa', 374, 272),
    // Asia & Middle East (24)
    cNode('Russia', 'Moscow', 'Asia', 460, 72),
    cNode('Turkey', 'Ankara', 'Asia', 388, 128),
    cNode('Israel', 'Jerusalem', 'Asia', 392, 146),
    cNode('Jordan', 'Amman', 'Asia', 396, 148),
    cNode('Saudi Arabia', 'Riyadh', 'Asia', 412, 160),
    cNode('UAE', 'Abu Dhabi', 'Asia', 428, 162),
    cNode('Iraq', 'Baghdad', 'Asia', 410, 142),
    cNode('Iran', 'Tehran', 'Asia', 432, 142),
    cNode('Kazakhstan', 'Astana', 'Asia', 458, 102),
    cNode('Uzbekistan', 'Tashkent', 'Asia', 456, 122),
    cNode('Afghanistan', 'Kabul', 'Asia', 464, 138),
    cNode('Pakistan', 'Islamabad', 'Asia', 470, 148),
    cNode('India', 'New Delhi', 'Asia', 486, 166),
    cNode('Nepal', 'Kathmandu', 'Asia', 498, 154),
    cNode('Bangladesh', 'Dhaka', 'Asia', 508, 166),
    cNode('Mongolia', 'Ulaanbaatar', 'Asia', 518, 108),
    cNode('China', 'Beijing', 'Asia', 530, 134),
    cNode('Myanmar', 'Naypyidaw', 'Asia', 514, 174),
    cNode('Thailand', 'Bangkok', 'Asia', 522, 184),
    cNode('Vietnam', 'Hanoi', 'Asia', 534, 180),
    cNode('Malaysia', 'Kuala Lumpur', 'Asia', 526, 200),
    cNode('Indonesia', 'Jakarta', 'Asia', 540, 214),
    cNode('Philippines', 'Manila', 'Asia', 562, 184),
    cNode('South Korea', 'Seoul', 'Asia', 566, 130),
    cNode('Japan', 'Tokyo', 'Asia', 586, 132),
    // Oceania (4)
    cNode('Australia', 'Canberra', 'Oceania', 564, 264),
    cNode('Papua New Guinea', 'Port Moresby', 'Oceania', 588, 218),
    cNode('Fiji', 'Suva', 'Oceania', 632, 254),
    cNode('New Zealand', 'Wellington', 'Oceania', 620, 296)
  );
     if (window.CODE_LANG_MODULES) {
    window.CODE_LANG_MODULES.push({
      id: 'L004',
      track: 'lang',
      domain: 'Languages & Hobbies',
      title: 'World Geography & Country Map',
      desc: 'Interactive 100-nation world map with search, region filters, capitals, and pinpoint location drills.',
      learnLessons: new Array(
        {
          step: 'UNIT 01 // GLOBAL CONTINENTS & REGIONAL CLUSTERS',
          title: 'Navigating 100 Nations From First Principles',
          body: 'Use the Search bar or Region buttons below the map to isolate North America, South America, Europe, Africa, Asia, or Oceania. Click any country beacon to inspect its capital city and regional coordinates.'
        },
        {
          step: 'UNIT 02 // STRATEGIC STRAITS & ORBITAL LANDMARKS',
          title: 'High-Value Geopolitical & Ground-Track Anchors',
          body: 'Anchor your mental map around major chokepoints and hubs: Egypt (Suez Canal), Turkey (Bosporus), Panama (Panama Canal), South Africa (Cape of Good Hope), Singapore/Malaysia (Strait of Malacca), and Japan/South Korea.'
        }
      ),
      explore: new Array(
        'Americas: Canada (Ottawa), USA (Washington D.C.), Mexico (Mexico City), Colombia (Bogota), Peru (Lima), Brazil (Brasilia), Chile (Santiago), Argentina (Buenos Aires).',
        'Europe: UK (London), France (Paris), Spain (Madrid), Germany (Berlin), Italy (Rome), Poland (Warsaw), Ukraine (Kyiv), Sweden (Stockholm), Greece (Athens).',
        'Africa & Middle East: Morocco (Rabat), Egypt (Cairo), Nigeria (Abuja), Ethiopia (Addis Ababa), Kenya (Nairobi), DR Congo (Kinshasa), South Africa (Pretoria), Saudi Arabia (Riyadh), Iran (Tehran).',
        'Asia & Oceania: Kazakhstan (Astana), India (New Delhi), China (Beijing), Thailand (Bangkok), Vietnam (Hanoi), Indonesia (Jakarta), South Korea (Seoul), Japan (Tokyo), Australia (Canberra), New Zealand (Wellington).'
      ),
      simConfig: { type: 'world_map', countries: COUNTRIES, controls: new Array() },
      scenarios: new Array()
    });
  }
})();
let mapRegionFilter = 'ALL';
let mapSearchQuery = '';
let mapSelectedCountry = null;
let mapTargetCountry = null;
let mapFeedbackMsg = 'Click any beacon or zoom in to inspect country & capital.';
let mapZoom = 1.0;
let mapPanX = 0;
let mapPanY = 0;

window.addEventListener('DOMContentLoaded', () => {
  const prevDraw = drawInteractiveSim;
  drawInteractiveSim = function(centerEl) {
    if (currentMod && currentMod.id === 'L004') {
      stopSimAnimation();
      centerEl.querySelectorAll('.sim-active-box').forEach(el => el.remove());

      const allCountries = currentMod.simConfig.countries;
      const filtered = allCountries.filter(c => {
        const matchReg = mapRegionFilter === 'ALL' || c.region === mapRegionFilter;
        const matchSearch = !mapSearchQuery || c.name.toLowerCase().includes(mapSearchQuery) || c.cap.toLowerCase().includes(mapSearchQuery);
        return matchReg && matchSearch;
      });

      if (currentWsMode === 'test' && filtered.length && (!mapTargetCountry || !filtered.includes(mapTargetCountry))) {
        mapTargetCountry = filtered[Math.floor(Math.random() * filtered.length)];
        mapFeedbackMsg = 'LOCATE ON MAP: ' + mapTargetCountry.name.toUpperCase();
      }

      const box = document.createElement('div');
      box.className = 'hud-box sim-active-box';
      box.style.width = '100%';
      box.style.maxWidth = '740px';

      const topBar = document.createElement('div');
      topBar.style.display = 'flex';
      topBar.style.justifyContent = 'space-between';
      topBar.style.alignItems = 'center';
      topBar.style.gap = '8px';
      topBar.style.marginBottom = '10px';

      const banner = document.createElement('div');
      banner.className = 'mono';
      banner.style.fontSize = '13px';
      banner.style.fontWeight = '700';
      banner.style.color = currentWsMode === 'test' ? '#fbbf24' : '#22d3ee';
      banner.textContent = currentWsMode === 'test'
        ? mapFeedbackMsg
        : (mapSelectedCountry
            ? mapSelectedCountry.name.toUpperCase() + ' // CAPITAL: ' + mapSelectedCountry.cap + ' (' + mapSelectedCountry.region + ')'
            : 'WORLD MAP (' + filtered.length + ' NATIONS) // SCROLL OR USE +/- TO ZOOM, DRAG TO PAN');

      const zoomBtns = document.createElement('div');
      zoomBtns.style.display = 'flex';
      zoomBtns.style.gap = '4px';

      const zIn = document.createElement('button');
      zIn.style.padding = '4px 9px'; zIn.textContent = '+';
      zIn.onclick = () => { mapZoom = Math.min(4.0, +(mapZoom + 0.5).toFixed(1)); renderWorkspace(); };

      const zOut = document.createElement('button');
      zOut.style.padding = '4px 9px'; zOut.textContent = '−';
      zOut.onclick = () => { mapZoom = Math.max(1.0, +(mapZoom - 0.5).toFixed(1)); if (mapZoom === 1) { mapPanX = 0; mapPanY = 0; } renderWorkspace(); };

      const zRst = document.createElement('button');
      zRst.style.padding = '4px 8px'; zRst.style.fontSize = '10px'; zRst.textContent = mapZoom.toFixed(1) + 'x';
      zRst.onclick = () => { mapZoom = 1.0; mapPanX = 0; mapPanY = 0; renderWorkspace(); };

      zoomBtns.append(zIn, zOut, zRst);
      topBar.append(banner, zoomBtns);

      const canvas = document.createElement('canvas');
      canvas.width = 680;
      canvas.height = 340;
      canvas.style.width = '100%';
      canvas.style.background = '#050811';
      canvas.style.border = '1px solid #1c2638';
      canvas.style.cursor = 'grab';

      const ctx = canvas.getContext('2d');

      function drawMapCanvas() {
        ctx.clearRect(0, 0, 680, 340);
        ctx.save();
        ctx.translate(340 + mapPanX, 170 + mapPanY);
        ctx.scale(mapZoom, mapZoom);
        ctx.translate(-340, -170);

        // Coordinate Graticule
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.08)';
        ctx.lineWidth = 1 / mapZoom;
        for (let gx = 0; gx <= 680; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 340); ctx.stroke(); }
        for (let gy = 0; gy <= 340; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(680, gy); ctx.stroke(); }

        const pt = (x, y) => new Array(x, y);
        const regions = new Array(
          new Array(pt(55,48), pt(128,42), pt(186,52), pt(204,92), pt(174,132), pt(148,154), pt(174,195), pt(144,178), pt(110,156), pt(94,116), pt(72,76)),
          new Array(pt(182,192), pt(218,190), pt(256,216), pt(246,268), pt(222,306), pt(198,304), pt(188,248), pt(178,212)),
          new Array(pt(296,86), pt(335,62), pt(382,62), pt(394,108), pt(376,134), pt(342,130), pt(302,132)),
          new Array(pt(302,138), pt(358,138), pt(392,148), pt(422,192), pt(402,256), pt(372,282), pt(354,232), pt(336,202), pt(294,186)),
          new Array(pt(394,62), pt(535,58), pt(602,88), pt(582,156), pt(548,208), pt(512,192), pt(484,182), pt(455,152), pt(412,172), pt(388,136)),
          new Array(pt(532,238), pt(596,236), pt(604,284), pt(542,282))
        );

        ctx.fillStyle = 'rgba(34, 211, 238, 0.09)';
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
        ctx.lineWidth = 1.4 / mapZoom;
        regions.forEach(poly => {
          ctx.beginPath();
          poly.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });

        // Draw national boundary mesh lines between neighboring nations
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 0.8 / mapZoom;
        for (let i = 0; i < filtered.length; i++) {
          for (let j = i + 1; j < filtered.length; j++) {
            if (filtered[i].region === filtered[j].region) {
              const d = Math.hypot(filtered[i].x - filtered[j].x, filtered[i].y - filtered[j].y);
              if (d < 34) {
                ctx.beginPath();
                ctx.moveTo(filtered[i].x, filtered[i].y);
                ctx.lineTo(filtered[j].x, filtered[j].y);
                ctx.stroke();
              }
            }
          }
        }

        // Country Beacons
        filtered.forEach(c => {
          const isSel = mapSelectedCountry && mapSelectedCountry.name === c.name;
          const r = (isSel ? 5.2 : 3.4) / Math.sqrt(mapZoom);
          ctx.fillStyle = isSel ? '#34d399' : '#fbbf24';
          ctx.beginPath();
          ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
          ctx.fill();

          const showLabel = (currentWsMode !== 'test' && (mapZoom >= 1.5 || mapRegionFilter !== 'ALL' || mapSearchQuery)) || isSel;
          if (showLabel) {
            ctx.fillStyle = isSel ? '#34d399' : '#e2e8f0';
            ctx.font = (10 / Math.sqrt(mapZoom)) + 'px JetBrains Mono, monospace';
            ctx.fillText(c.name, c.x + (6 / Math.sqrt(mapZoom)), c.y + (3 / Math.sqrt(mapZoom)));
          }
        });
        ctx.restore();
      }
      drawMapCanvas();

      // Mouse Wheel Zoom
      canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        mapZoom = e.deltaY < 0
          ? Math.min(4.0, +(mapZoom + 0.25).toFixed(2))
          : Math.max(1.0, +(mapZoom - 0.25).toFixed(2));
        if (mapZoom === 1) { mapPanX = 0; mapPanY = 0; }
        zRst.textContent = mapZoom.toFixed(1) + 'x';
        drawMapCanvas();
      }, { passive: false });

      // Drag to Pan vs Click to Select Country
      let dragging = false, moved = false, startX = 0, startY = 0;
      canvas.onmousedown = (e) => { dragging = true; moved = false; startX = e.clientX; startY = e.clientY; canvas.style.cursor = 'grabbing'; };
      canvas.onmousemove = (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 4) moved = true;
        startX = e.clientX; startY = e.clientY;
        mapPanX += dx; mapPanY += dy;
        drawMapCanvas();
      };
      canvas.onmouseup = (e) => {
        dragging = false;
        canvas.style.cursor = 'grab';
        if (moved) return;

        const rect = canvas.getBoundingClientRect();
        const rawX = (e.clientX - rect.left) * (canvas.width / rect.width);
        const rawY = (e.clientY - rect.top) * (canvas.height / rect.height);
        const worldX = (rawX - 340 - mapPanX) / mapZoom + 340;
        const worldY = (rawY - 170 - mapPanY) / mapZoom + 170;

        let nearest = null;
        let minDist = 16 / Math.sqrt(mapZoom);
        filtered.forEach(c => {
          const d = Math.hypot(c.x - worldX, c.y - worldY);
          if (d < minDist) { minDist = d; nearest = c; }
        });
        if (!nearest) return;
        mapSelectedCountry = nearest;

        if (currentWsMode === 'test' && mapTargetCountry) {
          if (nearest.name === mapTargetCountry.name) {
            runStreak++; cleanRuns++;
            if (typeof logTelemetryRun === 'function') logTelemetryRun('Languages & Hobbies', 1, false, 100, runStreak);
            const nextCand = filtered.filter(x => x.name !== mapTargetCountry.name);
            mapTargetCountry = nextCand.length ? nextCand[Math.floor(Math.random() * nextCand.length)] : nearest;
            mapFeedbackMsg = 'CORRECT! NEXT TARGET: ' + mapTargetCountry.name.toUpperCase();
          } else {
            runStreak = 0;
            mapFeedbackMsg = 'CLICKED ' + nearest.name.toUpperCase() + ' — FIND: ' + mapTargetCountry.name.toUpperCase();
          }
        }
        renderWorkspace();
      };

      const controlsBar = document.createElement('div');
      controlsBar.style.display = 'flex';
      controlsBar.style.flexWrap = 'wrap';
      controlsBar.style.justifyContent = 'space-between';
      controlsBar.style.gap = '8px';
      controlsBar.style.marginTop = '12px';

      const regRow = document.createElement('div');
      regRow.style.display = 'flex';
      regRow.style.flexWrap = 'wrap';
      regRow.style.gap = '5px';

      new Array('ALL', 'North America', 'South America', 'Europe', 'Africa', 'Asia', 'Oceania').forEach(reg => {
        const b = document.createElement('button');
        b.style.padding = '5px 9px';
        b.style.fontSize = '10px';
        if (mapRegionFilter === reg) b.className = 'btn-primary';
        b.textContent = reg.toUpperCase();
        b.onclick = () => {
          mapRegionFilter = reg;
          mapTargetCountry = null;
          mapZoom = reg === 'ALL' ? 1.0 : 1.6;
          mapPanX = 0;
          mapPanY = 0;
          renderWorkspace();
        };
        regRow.appendChild(b);
      });

      const searchInput = document.createElement('input');
      searchInput.type = 'text';
      searchInput.placeholder = 'Filter country or capital...';
      searchInput.value = mapSearchQuery;
      searchInput.style.cssText = 'background:#060911;border:1px solid #2e405e;color:#f8fafc;padding:5px 10px;font-size:12px;font-family:JetBrains Mono,monospace;';
      searchInput.oninput = (e) => {
        mapSearchQuery = e.target.value.trim().toLowerCase();
        renderWorkspace();
      };

      controlsBar.append(regRow, searchInput);
      box.append(topBar, canvas, controlsBar);
      centerEl.prepend(box);
      return;
    }
    prevDraw(centerEl);
  };
});
