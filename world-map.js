/* ==========================================================================
   ENGINEER 0001 // L004 INTERACTIVE WORLD GEOGRAPHY & COUNTRY MAP TRAINER
   ========================================================================== */

(function initWorldMapModule() {
  const cNode = (name, cap, region, x, y) => ({ name, cap, region, x, y });

  const COUNTRIES = new Array(
    // North America
    cNode('Canada', 'Ottawa', 'North America', 145, 78),
    cNode('United States', 'Washington, D.C.', 'North America', 140, 118),
    cNode('Mexico', 'Mexico City', 'North America', 128, 156),
    cNode('Cuba', 'Havana', 'North America', 176, 158),
    cNode('Panama', 'Panama City', 'North America', 174, 184),
    // South America
    cNode('Colombia', 'Bogota', 'South America', 194, 198),
    cNode('Venezuela', 'Caracas', 'South America', 212, 192),
    cNode('Peru', 'Lima', 'South America', 190, 232),
    cNode('Brazil', 'Brasilia', 'South America', 238, 238),
    cNode('Chile', 'Santiago', 'South America', 202, 286),
    cNode('Argentina', 'Buenos Aires', 'South America', 216, 288),
    // Europe
    cNode('United Kingdom', 'London', 'Europe', 316, 94),
    cNode('France', 'Paris', 'Europe', 326, 108),
    cNode('Spain', 'Madrid', 'Europe', 314, 122),
    cNode('Germany', 'Berlin', 'Europe', 344, 100),
    cNode('Italy', 'Rome', 'Europe', 346, 120),
    cNode('Sweden', 'Stockholm', 'Europe', 352, 74),
    cNode('Poland', 'Warsaw', 'Europe', 362, 100),
    cNode('Ukraine', 'Kyiv', 'Europe', 384, 104),
    cNode('Greece', 'Athens', 'Europe', 368, 128),
    // Africa
    cNode('Morocco', 'Rabat', 'Africa', 310, 142),
    cNode('Egypt', 'Cairo', 'Africa', 382, 150),
    cNode('Nigeria', 'Abuja', 'Africa', 344, 186),
    cNode('Ethiopia', 'Addis Ababa', 'Africa', 404, 188),
    cNode('Kenya', 'Nairobi', 'Africa', 400, 206),
    cNode('DR Congo', 'Kinshasa', 'Africa', 368, 212),
    cNode('South Africa', 'Pretoria', 'Africa', 372, 268),
    // Asia
    cNode('Russia', 'Moscow', 'Asia', 460, 74),
    cNode('Turkey', 'Ankara', 'Asia', 388, 126),
    cNode('Saudi Arabia', 'Riyadh', 'Asia', 412, 158),
    cNode('Iran', 'Tehran', 'Asia', 432, 140),
    cNode('India', 'New Delhi', 'Asia', 484, 164),
    cNode('Kazakhstan', 'Astana', 'Asia', 456, 104),
    cNode('China', 'Beijing', 'Asia', 526, 134),
    cNode('Thailand', 'Bangkok', 'Asia', 518, 178),
    cNode('Indonesia', 'Jakarta', 'Asia', 536, 212),
    cNode('South Korea', 'Seoul', 'Asia', 564, 130),
    cNode('Japan', 'Tokyo', 'Asia', 584, 132),
    // Oceania
    cNode('Australia', 'Canberra', 'Oceania', 562, 262),
    cNode('New Zealand', 'Wellington', 'Oceania', 618, 294)
  );

  if (window.CODE_LANG_MODULES) {
    window.CODE_LANG_MODULES.push({
      id: 'L004',
      track: 'lang',
      domain: 'Languages & Hobbies',
      title: 'World Geography & Country Map',
      desc: 'Interactive clickable world map to master country locations, regional boundaries, and capitals.',
      learnLessons: new Array(
        {
          step: 'UNIT 01 // GLOBAL CONTINENTS & COORDINATE ANCHORS',
          title: 'Navigating the World Map From First Principles',
          body: 'Click any glowing country beacon on the interactive map above to inspect its capital city, continent, and regional neighbors. Use the Region Filter on the right to isolate Europe, Africa, Asia, the Americas, or Oceania.'
        },
        {
          step: 'UNIT 02 // STRATEGIC STRAITS, CAPITALS & CHOKEPOINTS',
          title: 'High-Value Geopolitical & Orbital Ground Track Landmarks',
          body: 'Mastering world geography starts with coastal anchors and major hubs: Egypt (Suez Canal), Turkey (Bosporus Strait), Panama (Panama Canal), South Africa (Cape of Good Hope), and Japan/South Korea along the Pacific Rim.'
        }
      ),
      explore: new Array(
        'Americas: Canada (Ottawa), USA (Washington D.C.), Mexico (Mexico City), Brazil (Brasilia), Argentina (Buenos Aires), Chile (Santiago).',
        'Europe: UK (London), France (Paris), Germany (Berlin), Spain (Madrid), Italy (Rome), Poland (Warsaw), Ukraine (Kyiv).',
        'Africa & Middle East: Egypt (Cairo), Nigeria (Abuja), Ethiopia (Addis Ababa), Kenya (Nairobi), South Africa (Pretoria), Saudi Arabia (Riyadh).',
        'Asia & Oceania: China (Beijing), India (New Delhi), Japan (Tokyo), South Korea (Seoul), Indonesia (Jakarta), Australia (Canberra).'
      ),
      simConfig: {
        type: 'world_map',
        countries: COUNTRIES,
        controls: new Array()
      },
      scenarios: new Array()
    });
  }
})();
/* ==========================================================================
   INTERACTIVE WORLD MAP RENDERER & PINPOINT TEST ENGINE
   ========================================================================== */

let mapRegionFilter = 'ALL';
let mapSelectedCountry = null;
let mapTargetCountry = null;
let mapFeedbackMsg = 'Click any beacon to inspect country & capital.';

window.addEventListener('DOMContentLoaded', () => {
  const prevDraw = drawInteractiveSim;
  drawInteractiveSim = function(centerEl) {
    if (currentMod && currentMod.id === 'L004') {
      stopSimAnimation();
      const allCountries = currentMod.simConfig.countries;
      const filtered = mapRegionFilter === 'ALL'
        ? allCountries
        : allCountries.filter(c => c.region === mapRegionFilter);

      if (currentWsMode === 'test' && (!mapTargetCountry || !filtered.includes(mapTargetCountry))) {
        mapTargetCountry = filtered[Math.floor(Math.random() * filtered.length)];
        mapFeedbackMsg = 'LOCATE ON MAP: ' + mapTargetCountry.name.toUpperCase();
      }

      const box = document.createElement('div');
      box.className = 'hud-box';
      box.style.width = '100%';
      box.style.maxWidth = '700px';

      const banner = document.createElement('div');
      banner.className = 'mono';
      banner.style.fontSize = '14px';
      banner.style.fontWeight = '700';
      banner.style.marginBottom = '10px';
      banner.style.color = currentWsMode === 'test' ? '#fbbf24' : '#22d3ee';
      banner.textContent = currentWsMode === 'test'
        ? mapFeedbackMsg
        : (mapSelectedCountry
            ? mapSelectedCountry.name.toUpperCase() + ' // CAPITAL: ' + mapSelectedCountry.cap + ' (' + mapSelectedCountry.region + ')'
            : 'WORLD MAP SANDBOX // CLICK ANY BEACON TO INSPECT');

      const canvas = document.createElement('canvas');
      canvas.width = 660;
      canvas.height = 330;
      canvas.style.width = '100%';
      canvas.style.background = '#050811';
      canvas.style.border = '1px solid #1c2638';
      canvas.style.cursor = 'crosshair';

      const ctx = canvas.getContext('2d');

      // Lat/Lon Graticule Grid
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= 660; gx += 55) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 330); ctx.stroke();
      }
      for (let gy = 0; gy <= 330; gy += 55) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(660, gy); ctx.stroke();
      }

      // Stylized Continental Silhouettes
      const landMasses = new Array(
        new Array([65,55],[195,55],[210,125],[175,185],[120,175],[85,115]),
        new Array([180,190],[255,205],[240,305],[195,300]),
        new Array([295,65],[395,65],[390,135],[300,135]),
        new Array([300,140],[405,140],[415,245],[360,285],[335,215]),
        new Array([395,55],[595,65],[590,195],[475,205],[400,145]),
        new Array([530,235],[615,235],[625,295],[535,285])
      );

      ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
      landMasses.forEach(poly => {
        ctx.beginPath();
        poly.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Country Beacons
      filtered.forEach(c => {
        const isSel = mapSelectedCountry && mapSelectedCountry.name === c.name;
        ctx.fillStyle = isSel ? '#34d399' : '#fbbf24';
        ctx.beginPath();
        ctx.arc(c.x, c.y, isSel ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (currentWsMode !== 'test' || isSel) {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '10px JetBrains Mono, monospace';
          ctx.fillText(c.name, c.x + 8, c.y + 3);
        }
      });

      canvas.onclick = (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const clickX = (e.clientX - rect.left) * scaleX;
        const clickY = (e.clientY - rect.top) * scaleY;

        let nearest = null;
        let minDist = 22;
        filtered.forEach(c => {
          const d = Math.hypot(c.x - clickX, c.y - clickY);
          if (d < minDist) { minDist = d; nearest = c; }
        });

        if (!nearest) return;
        mapSelectedCountry = nearest;

        if (currentWsMode === 'test' && mapTargetCountry) {
          if (nearest.name === mapTargetCountry.name) {
            runStreak++;
            cleanRuns++;
            if (typeof logTelemetryRun === 'function') {
              logTelemetryRun('Languages & Hobbies', 1, false, 100, runStreak);
            }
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

      // Region Filter Bar
      const regRow = document.createElement('div');
      regRow.style.display = 'flex';
      regRow.style.flexWrap = 'wrap';
      regRow.style.gap = '6px';
      regRow.style.marginTop = '12px';

      new Array('ALL', 'North America', 'South America', 'Europe', 'Africa', 'Asia', 'Oceania').forEach(reg => {
        const b = document.createElement('button');
        b.style.padding = '5px 10px';
        b.style.fontSize = '11px';
        if (mapRegionFilter === reg) b.className = 'btn-primary';
        b.textContent = reg.toUpperCase();
        b.onclick = () => {
          mapRegionFilter = reg;
          mapTargetCountry = null;
          renderWorkspace();
        };
        regRow.appendChild(b);
      });

      box.append(banner, canvas, regRow);
      centerEl.appendChild(box);
      return;
    }
    prevDraw(centerEl);
  };
});
