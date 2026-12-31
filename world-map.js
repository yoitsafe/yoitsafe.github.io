/* ==========================================================================
   world-map.js — L004 Interactive World Geography & Vector Map Engine
   Zero-dependency, instant-loading embedded vector borders + zoom/pan + quiz
   ========================================================================== */

(function () {
  'use strict';

  // Simplified, fast-rendering [lon, lat] polygon rings for major global countries & regions
  const WORLD_COUNTRIES = [
    {
      id: 'USA',
      name: 'United States',
      capital: 'Washington, D.C.',
      region: 'North America',
      language: 'English',
      coords: [-98.5, 39.8],
      polys: [
        [[-124.7, 48.4], [-117.0, 49.0], [-104.0, 49.0], [-95.1, 49.3], [-89.5, 48.0], [-82.5, 45.5], [-75.0, 45.0], [-67.0, 45.1], [-70.5, 41.5], [-75.5, 38.5], [-76.0, 35.0], [-80.5, 32.0], [-80.1, 25.4], [-82.5, 27.5], [-84.5, 30.0], [-89.5, 29.2], [-97.1, 25.9], [-103.0, 29.0], [-106.5, 31.8], [-114.7, 32.7], [-117.1, 32.5], [-122.4, 37.8], [-124.4, 40.4], [-124.7, 48.4]],
        [[-166.0, 68.0], [-141.0, 69.6], [-141.0, 60.2], [-152.0, 59.0], [-162.0, 55.0], [-165.0, 60.5], [-166.0, 68.0]]
      ]
    },
    {
      id: 'CAN',
      name: 'Canada',
      capital: 'Ottawa',
      region: 'North America',
      language: 'English / French',
      coords: [-106.3, 56.1],
      polys: [
        [[-141.0, 69.6], [-125.0, 70.0], [-110.0, 72.0], [-85.0, 73.0], [-65.0, 62.0], [-64.0, 54.0], [-55.6, 51.5], [-60.0, 46.0], [-67.0, 45.1], [-75.0, 45.0], [-82.5, 45.5], [-89.5, 48.0], [-95.1, 49.3], [-104.0, 49.0], [-117.0, 49.0], [-124.7, 48.4], [-130.0, 54.5], [-141.0, 60.2], [-141.0, 69.6]]
      ]
    },
    {
      id: 'MEX',
      name: 'Mexico',
      capital: 'Mexico City',
      region: 'North America',
      language: 'Spanish',
      coords: [-102.5, 23.6],
      polys: [
        [[-117.1, 32.5], [-114.7, 32.7], [-106.5, 31.8], [-103.0, 29.0], [-97.1, 25.9], [-97.5, 21.5], [-92.0, 18.5], [-87.0, 21.5], [-88.3, 18.0], [-92.2, 14.6], [-96.0, 15.8], [-105.5, 20.4], [-110.0, 24.0], [-114.5, 28.0], [-117.1, 32.5]]
      ]
    },
    {
      id: 'BRA',
      name: 'Brazil',
      capital: 'Brasilia',
      region: 'South America',
      language: 'Portuguese',
      coords: [-51.9, -14.2],
      polys: [
        [[-70.0, 2.0], [-60.0, 4.5], [-51.0, 2.0], [-44.0, -2.5], [-35.0, -6.0], [-38.5, -13.0], [-41.0, -22.0], [-48.5, -26.0], [-53.4, -33.7], [-57.6, -30.2], [-58.0, -22.0], [-65.0, -11.0], [-73.5, -7.5], [-70.0, 2.0]]
      ]
    },
    {
      id: 'ARG',
      name: 'Argentina',
      capital: 'Buenos Aires',
      region: 'South America',
      language: 'Spanish',
      coords: [-63.6, -38.4],
      polys: [
        [[-66.0, -22.0], [-58.0, -22.0], [-57.6, -30.2], [-53.4, -33.7], [-58.0, -38.0], [-63.0, -41.0], [-66.0, -47.0], [-68.5, -54.8], [-71.5, -52.0], [-71.0, -41.0], [-70.0, -32.0], [-68.5, -24.0], [-66.0, -22.0]]
      ]
    },
    {
      id: 'COL',
      name: 'Colombia',
      capital: 'Bogota',
      region: 'South America',
      language: 'Spanish',
      coords: [-74.3, 4.6],
      polys: [
        [[-77.5, 8.5], [-71.5, 12.2], [-67.0, 6.0], [-70.0, 2.0], [-73.5, -7.5], [-78.8, 1.4], [-77.5, 8.5]]
      ]
    },
    {
      id: 'PER',
      name: 'Peru',
      capital: 'Lima',
      region: 'South America',
      language: 'Spanish',
      coords: [-75.0, -9.2],
      polys: [
        [[-81.3, -4.5], [-75.0, -0.5], [-70.0, -4.2], [-69.0, -12.5], [-70.3, -18.3], [-76.2, -14.0], [-81.3, -4.5]]
      ]
    },
    {
      id: 'CHL',
      name: 'Chile',
      capital: 'Santiago',
      region: 'South America',
      language: 'Spanish',
      coords: [-71.5, -35.7],
      polys: [
        [[-70.3, -18.3], [-68.5, -24.0], [-70.0, -32.0], [-71.0, -41.0], [-71.5, -52.0], [-68.5, -54.8], [-74.5, -52.5], [-73.5, -42.0], [-71.5, -30.0], [-70.3, -18.3]]
      ]
    },
    {
      id: 'GBR',
      name: 'United Kingdom',
      capital: 'London',
      region: 'Europe',
      language: 'English',
      coords: [-3.4, 55.3],
      polys: [
        [[-5.5, 50.1], [1.7, 51.3], [0.5, 53.5], [-3.0, 58.6], [-5.2, 58.5], [-4.8, 54.5], [-5.5, 50.1]]
      ]
    },
    {
      id: 'FRA',
      name: 'France',
      capital: 'Paris',
      region: 'Europe',
      language: 'French',
      coords: [2.2, 46.2],
      polys: [
        [[-4.7, 48.4], [2.5, 51.1], [8.2, 49.0], [7.5, 43.8], [3.1, 42.4], [-1.8, 43.4], [-1.5, 46.5], [-4.7, 48.4]]
      ]
    },
    {
      id: 'ESP',
      name: 'Spain',
      capital: 'Madrid',
      region: 'Europe',
      language: 'Spanish',
      coords: [-3.7, 40.4],
      polys: [
        [[-9.2, 43.0], [-1.8, 43.4], [3.1, 42.4], [-0.5, 38.0], [-5.6, 36.0], [-8.9, 37.0], [-9.2, 43.0]]
      ]
    },
    {
      id: 'DEU',
      name: 'Germany',
      capital: 'Berlin',
      region: 'Europe',
      language: 'German',
      coords: [10.4, 51.1],
      polys: [
        [[6.1, 51.8], [8.6, 54.9], [14.2, 53.9], [14.8, 51.0], [13.0, 47.6], [7.6, 47.6], [6.1, 51.8]]
      ]
    },
    {
      id: 'ITA',
      name: 'Italy',
      capital: 'Rome',
      region: 'Europe',
      language: 'Italian',
      coords: [12.6, 41.9],
      polys: [
        [[7.5, 45.8], [13.7, 46.5], [13.8, 44.5], [18.4, 40.2], [15.6, 38.0], [12.5, 41.8], [9.8, 44.1], [7.5, 45.8]]
      ]
    },
    {
      id: 'POL',
      name: 'Poland',
      capital: 'Warsaw',
      region: 'Europe',
      language: 'Polish',
      coords: [19.1, 51.9],
      polys: [
        [[14.2, 53.9], [19.6, 54.5], [23.9, 53.5], [22.8, 49.1], [14.8, 51.0], [14.2, 53.9]]
      ]
    },
    {
      id: 'UKR',
      name: 'Ukraine',
      capital: 'Kyiv',
      region: 'Europe',
      language: 'Ukrainian',
      coords: [31.2, 48.4],
      polys: [
        [[22.8, 49.1], [23.9, 51.5], [32.0, 52.3], [39.5, 49.5], [36.5, 46.5], [29.6, 45.4], [22.8, 49.1]]
      ]
    },
    {
      id: 'NOR',
      name: 'Norway & Sweden',
      capital: 'Oslo / Stockholm',
      region: 'Europe',
      language: 'Norwegian / Swedish',
      coords: [14.0, 62.0],
      polys: [
        [[5.0, 59.0], [11.0, 65.0], [20.0, 69.5], [30.0, 70.0], [24.0, 65.8], [18.5, 60.0], [13.0, 55.5], [11.0, 58.5], [5.0, 59.0]]
      ]
    },
    {
      id: 'RUS',
      name: 'Russia',
      capital: 'Moscow',
      region: 'Eurasia',
      language: 'Russian',
      coords: [95.0, 61.5],
      polys: [
        [[28.0, 59.5], [40.0, 67.0], [68.0, 69.0], [105.0, 75.0], [140.0, 72.0], [175.0, 66.0], [160.0, 54.0], [135.0, 44.0], [115.0, 50.0], [85.0, 50.0], [55.0, 51.0], [39.5, 49.5], [32.0, 52.3], [28.0, 59.5]]
      ]
    },
    {
      id: 'TUR',
      name: 'Turkey',
      capital: 'Ankara',
      region: 'Middle East / Europe',
      language: 'Turkish',
      coords: [35.2, 39.0],
      polys: [
        [[26.2, 40.5], [41.5, 41.5], [44.5, 39.5], [36.0, 36.2], [27.2, 37.0], [26.2, 40.5]]
      ]
    },
    {
      id: 'EGY',
      name: 'Egypt',
      capital: 'Cairo',
      region: 'Africa',
      language: 'Arabic',
      coords: [30.8, 26.8],
      polys: [
        [[25.0, 31.5], [34.2, 31.2], [36.8, 22.0], [25.0, 22.0], [25.0, 31.5]]
      ]
    },
    {
      id: 'MAR',
      name: 'Morocco & Algeria',
      capital: 'Rabat / Algiers',
      region: 'Africa',
      language: 'Arabic / Amazigh / French',
      coords: [1.6, 28.0],
      polys: [
        [[-9.5, 30.0], [-5.5, 35.8], [8.5, 36.8], [11.5, 32.5], [9.5, 24.0], [-4.5, 25.0], [-9.5, 30.0]]
      ]
    },
    {
      id: 'NGA',
      name: 'Nigeria',
      capital: 'Abuja',
      region: 'Africa',
      language: 'English / Hausa / Yoruba / Igbo',
      coords: [8.7, 9.1],
      polys: [
        [[2.8, 6.5], [3.6, 11.8], [13.5, 13.5], [13.0, 7.0], [8.5, 4.5], [2.8, 6.5]]
      ]
    },
    {
      id: 'ETH',
      name: 'Ethiopia & Horn',
      capital: 'Addis Ababa',
      region: 'Africa',
      language: 'Amharic / Oromo',
      coords: [40.5, 9.1],
      polys: [
        [[33.5, 14.0], [43.0, 11.8], [51.2, 11.8], [41.5, -1.0], [34.0, 4.5], [33.5, 14.0]]
      ]
    },
    {
      id: 'COD',
      name: 'DR Congo',
      capital: 'Kinshasa',
      region: 'Africa',
      language: 'French / Lingala / Swahili',
      coords: [21.8, -4.0],
      polys: [
        [[12.3, -5.8], [18.5, 4.2], [29.8, 4.2], [30.5, -12.0], [22.0, -11.5], [12.3, -5.8]]
      ]
    },
    {
      id: 'ZAF',
      name: 'South Africa',
      capital: 'Pretoria / Cape Town',
      region: 'Africa',
      language: 'Zulu / Xhosa / Afrikaans / English',
      coords: [22.9, -30.6],
      polys: [
        [[16.5, -28.5], [20.0, -24.8], [31.5, -22.5], [32.8, -26.8], [28.0, -33.0], [18.4, -34.3], [16.5, -28.5]]
      ]
    },
    {
      id: 'SAU',
      name: 'Saudi Arabia',
      capital: 'Riyadh',
      region: 'Middle East',
      language: 'Arabic',
      coords: [45.1, 23.9],
      polys: [
        [[35.0, 29.0], [48.0, 29.5], [55.2, 24.0], [52.0, 16.5], [43.0, 16.5], [35.0, 29.0]]
      ]
    },
    {
      id: 'IRN',
      name: 'Iran',
      capital: 'Tehran',
      region: 'Middle East',
      language: 'Persian',
      coords: [53.7, 32.4],
      polys: [
        [[44.5, 39.5], [54.0, 38.0], [61.2, 35.5], [61.5, 25.3], [50.0, 29.8], [44.5, 39.5]]
      ]
    },
    {
      id: 'IND',
      name: 'India',
      capital: 'New Delhi',
      region: 'South Asia',
      language: 'Hindi / English',
      coords: [78.9, 20.6],
      polys: [
        [[68.5, 23.8], [75.0, 34.5], [88.5, 27.5], [96.5, 28.0], [88.5, 21.8], [80.3, 13.0], [77.5, 8.1], [72.8, 19.0], [68.5, 23.8]]
      ]
    },
    {
      id: 'CHN',
      name: 'China',
      capital: 'Beijing',
      region: 'East Asia',
      language: 'Mandarin Chinese',
      coords: [104.2, 35.9],
      polys: [
        [[75.0, 39.5], [88.0, 48.5], [118.0, 49.5], [134.0, 48.0], [124.0, 40.0], [121.8, 31.0], [114.0, 22.3], [100.0, 21.5], [88.5, 27.5], [78.0, 33.0], [75.0, 39.5]]
      ]
    },
    {
      id: 'JPN',
      name: 'Japan',
      capital: 'Tokyo',
      region: 'East Asia',
      language: 'Japanese',
      coords: [138.2, 36.2],
      polys: [
        [[130.5, 31.5], [135.5, 34.5], [140.5, 35.8], [141.8, 41.2], [145.0, 43.8], [141.0, 45.2], [139.5, 39.5], [136.5, 36.5], [130.5, 33.5], [130.5, 31.5]]
      ]
    },
    {
      id: 'KOR',
      name: 'South Korea',
      capital: 'Seoul',
      region: 'East Asia',
      language: 'Korean',
      coords: [127.8, 36.5],
      polys: [
        [[126.2, 34.6], [129.3, 35.2], [129.4, 38.2], [126.4, 37.9], [126.2, 34.6]]
      ]
    },
    {
      id: 'IDN',
      name: 'Indonesia',
      capital: 'Jakarta',
      region: 'Southeast Asia',
      language: 'Indonesian',
      coords: [113.9, -0.8],
      polys: [
        [[95.5, 5.4], [105.5, -5.8], [104.0, -6.5], [95.2, 2.5], [95.5, 5.4]],
        [[106.0, -6.2], [114.5, -8.3], [114.5, -7.2], [106.0, -5.8], [106.0, -6.2]],
        [[109.0, 1.5], [118.5, 4.0], [117.5, -3.8], [110.5, -3.2], [109.0, 1.5]]
      ]
    },
    {
      id: 'AUS',
      name: 'Australia',
      capital: 'Canberra',
      region: 'Oceania',
      language: 'English',
      coords: [133.8, -25.3],
      polys: [
        [[114.0, -22.0], [129.0, -14.5], [136.5, -12.2], [142.5, -10.8], [153.5, -28.0], [149.8, -37.5], [138.5, -35.0], [129.0, -31.8], [115.0, -34.2], [114.0, -22.0]]
      ]
    },
    {
      id: 'NZL',
      name: 'New Zealand',
      capital: 'Wellington',
      region: 'Oceania',
      language: 'English / Maori',
      coords: [174.9, -40.9],
      polys: [
        [[166.5, -46.0], [174.0, -41.2], [178.0, -37.6], [173.0, -34.5], [171.5, -42.5], [166.5, -46.0]]
      ]
    }
  ];

  // State for interactive canvas
  let state = {
    zoom: 1.0,
    panX: 0,
    panY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    selectedId: 'USA',
    hoveredId: null,
    quizTarget: null,
    quizScore: 0,
    quizAttempts: 0
  };

  function lonToX(lon, width) {
    return ((lon + 180) / 360) * width;
  }

  function latToY(lat, height) {
    return ((90 - lat) / 180) * height;
  }

  function screenToMap(sx, sy, width, height) {
    const cx = width / 2;
    const cy = height / 2;
    const mx = (sx - cx - state.panX) / state.zoom + cx;
    const my = (sy - cy - state.panY) / state.zoom + cy;
    return { mx, my };
  }

  function pointInPolygon(x, y, ring, width, height) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = lonToX(ring[i][0], width);
      const yi = latToY(ring[i][1], height);
      const xj = lonToX(ring[j][0], width);
      const yj = latToY(ring[j][1], height);
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function hitTest(sx, sy, width, height) {
    const { mx, my } = screenToMap(sx, sy, width, height);
    for (let i = WORLD_COUNTRIES.length - 1; i >= 0; i--) {
      const country = WORLD_COUNTRIES[i];
      for (let p = 0; p < country.polys.length; p++) {
        if (pointInPolygon(mx, my, country.polys[p], width, height)) {
          return country;
        }
      }
    }
    return null;
  }

  function pickNextQuizTarget() {
    const pool = WORLD_COUNTRIES.filter(c => !state.quizTarget || c.id !== state.quizTarget.id);
    state.quizTarget = pool[Math.floor(Math.random() * pool.length)];
  }

  function updateSidebarUI(container) {
    const infoBox = container.querySelector('#wm-selected-info');
    const quizBox = container.querySelector('#wm-quiz-banner');
    const country = WORLD_COUNTRIES.find(c => c.id === state.selectedId) || WORLD_COUNTRIES[0];

    if (infoBox && country) {
      infoBox.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#38bdf8;">ISO // ' + country.id + '</span>' +
          '<span style="font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#94a3b8;">' + country.region.toUpperCase() + '</span>' +
        '</div>' +
        '<div style="font-size:18px;font-weight:700;color:#f8fafc;margin-bottom:8px;">' + country.name + '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;font-family:\'JetBrains Mono\',monospace;">' +
          '<div style="background:rgba(15,23,42,0.75);padding:8px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
            '<div style="color:#64748b;font-size:10px;">CAPITAL</div>' +
            '<div style="color:#e2e8f0;margin-top:2px;">' + country.capital + '</div>' +
          '</div>' +
          '<div style="background:rgba(15,23,42,0.75);padding:8px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
            '<div style="color:#64748b;font-size:10px;">PRIMARY LANGUAGE</div>' +
            '<div style="color:#e2e8f0;margin-top:2px;">' + country.language + '</div>' +
          '</div>' +
          '<div style="grid-column:1 / -1;background:rgba(15,23,42,0.75);padding:8px;border:1px solid rgba(56,189,248,0.2);border-radius:4px;">' +
            '<div style="color:#64748b;font-size:10px;">CENTROID TELEMETRY</div>' +
            '<div style="color:#38bdf8;margin-top:2px;">LAT ' + country.coords[1].toFixed(2) + '° // LON ' + country.coords[0].toFixed(2) + '°</div>' +
          '</div>' +
        '</div>';
    }

    if (quizBox) {
      if (state.quizTarget) {
        quizBox.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
            '<div>' +
              '<span style="font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#fbbf24;">TARGET LOCK //</span>' +
              '<span style="font-size:13px;font-weight:600;color:#f8fafc;"> Locate <strong style="color:#38bdf8;">' + state.quizTarget.name + '</strong> (Capital: ' + state.quizTarget.capital + ')</span>' +
            '</div>' +
            '<div style="font-family:\'JetBrains Mono\',monospace;font-size:12px;color:#34d399;">' +
              'SCORE: ' + state.quizScore + '/' + state.quizAttempts +
              '<button id="wm-quiz-stop" style="margin-left:8px;background:rgba(248,113,113,0.15);border:1px solid #f87171;color:#fca5a5;padding:3px 8px;border-radius:4px;cursor:pointer;font-size:11px;">END DRILL</button>' +
            '</div>' +
          '</div>';
        const stopBtn = quizBox.querySelector('#wm-quiz-stop');
        if (stopBtn) {
          stopBtn.onclick = () => {
            state.quizTarget = null;
            updateSidebarUI(container);
          };
        }
      } else {
        quizBox.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
            '<span style="font-family:\'JetBrains Mono\',monospace;font-size:12px;color:#94a3b8;">VECTOR MAP READY // 0ms LOCAL GEOMETRY</span>' +
            '<button id="wm-quiz-start" style="background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#38bdf8;padding:5px 12px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:11px;font-weight:600;">START GEO DRILL →</button>' +
          '</div>';
        const startBtn = quizBox.querySelector('#wm-quiz-start');
        if (startBtn) {
          startBtn.onclick = () => {
            state.quizScore = 0;
            state.quizAttempts = 0;
            pickNextQuizTarget();
            updateSidebarUI(container);
          };
        }
      }
    }
  }

  function renderWorldMap(container) {
    if (!container) return;

    container.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:12px;width:100%;">' +
        '<div id="wm-quiz-banner" style="background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.3);border-radius:6px;padding:10px 14px;"></div>' +
        '<div style="position:relative;width:100%;height:380px;background:#060b14;border:1px solid rgba(56,189,248,0.35);border-radius:8px;overflow:hidden;">' +
          '<canvas id="wm-canvas" style="display:block;width:100%;height:100%;cursor:grab;"></canvas>' +
          '<div style="position:absolute;top:10px;right:10px;display:flex;gap:6px;">' +
            '<button id="wm-zoom-in" style="background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.4);color:#38bdf8;width:28px;height:28px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-weight:700;">+</button>' +
            '<button id="wm-zoom-out" style="background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.4);color:#38bdf8;width:28px;height:28px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-weight:700;">−</button>' +
            '<button id="wm-reset" style="background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.4);color:#94a3b8;padding:0 8px;height:28px;border-radius:4px;cursor:pointer;font-family:\'JetBrains Mono\',monospace;font-size:10px;">RESET</button>' +
          '</div>' +
          '<div style="position:absolute;bottom:8px;left:10px;font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#64748b;pointer-events:none;">' +
            'DRAG TO PAN // SCROLL TO ZOOM // CLICK COUNTRY TO INSPECT' +
          '</div>' +
        '</div>' +
        '<div id="wm-selected-info" style="background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.28);border-radius:6px;padding:12px;"></div>' +
        '<div style="background:rgba(15,23,42,0.65);border:1px solid rgba(148,163,184,0.2);border-radius:6px;padding:10px;">' +
          '<div style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#64748b;margin-bottom:6px;">QUICK TELEPORT INDEX</div>' +
          '<div id="wm-country-chips" style="display:flex;flex-wrap:wrap;gap:5px;"></div>' +
        '</div>' +
      '</div>';

    // Mouse / Touch Interaction
    canvas.addEventListener('mousedown', e => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mouseup', () => {
      state.dragging = false;
      canvas.style.cursor = 'grab';
    });

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (state.dragging) {
        state.panX += e.clientX - state.lastX;
        state.panY += e.clientY - state.lastY;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        draw();
        return;
      }

      const hit = hitTest(sx, sy, rect.width, rect.height);
      const nextHover = hit ? hit.id : null;
      if (nextHover !== state.hoveredId) {
        state.hoveredId = nextHover;
        canvas.style.cursor = nextHover ? 'pointer' : 'grab';
        draw();
      }
    });

    canvas.addEventListener('click', e => {
      const rect = canvas.getBoundingClientRect();
      const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height);
      if (hit) {
        state.selectedId = hit.id;
        if (state.quizTarget) {
          state.quizAttempts += 1;
          if (hit.id === state.quizTarget.id) {
            state.quizScore += 1;
            if (window.PRJ001 && typeof window.PRJ001.logAttempt === 'function') {
              window.PRJ001.logAttempt('LANGUAGES', true);
            }
            pickNextQuizTarget();
          } else if (window.PRJ001 && typeof window.PRJ001.logAttempt === 'function') {
            window.PRJ001.logAttempt('LANGUAGES', false);
          }
        }
        updateSidebarUI(container);
        draw();
      }
    });

    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.18 : 0.85;
      state.zoom = Math.min(6.0, Math.max(0.85, state.zoom * factor));
      draw();
    }, { passive: false });

    // Zoom Buttons
    container.querySelector('#wm-zoom-in').onclick = () => {
      state.zoom = Math.min(6.0, state.zoom * 1.25);
      draw();
    };
    container.querySelector('#wm-zoom-out').onclick = () => {
      state.zoom = Math.max(0.85, state.zoom * 0.8);
      draw();
    };
    container.querySelector('#wm-reset').onclick = () => {
      state.zoom = 1.0;
      state.panX = 0;
      state.panY = 0;
      draw();
    };

    updateSidebarUI(container);
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  // Export globally under all common hook names used by app.js / workspaces-code-lang.js
  window.WorldMapEngine = {
    render: renderWorldMap,
    init: renderWorldMap,
    countries: WORLD_COUNTRIES
  };
  window.initWorldMap = renderWorldMap;
  window.renderWorldMap = renderWorldMap;

  // Auto-mount if a container is already present or injected dynamically
  function autoMount() {
    const target =
      document.getElementById('world-map-container') ||
      document.getElementById('l004-map-container') ||
      document.querySelector('[data-world-map]');
    if (target && !target.dataset.wmMounted) {
      target.dataset.wmMounted = 'true';
      renderWorldMap(target);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }

  const observer = new MutationObserver(autoMount);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
