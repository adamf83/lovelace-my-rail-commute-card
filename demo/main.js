import './icons.js';
import { clock } from '../src/core/clock.js';
import '../src/my-rail-commute-card.js';
import { SCENARIOS, buildScenario, makeHass, DEMO_NOW } from './scenarios.js';

const params = new URLSearchParams(location.search);
const live = params.has('live');
const startedAt = Date.now();

// Frozen demo clock (or real elapsed time from DEMO_NOW with ?live)
let scenarioNow = DEMO_NOW;
clock.now = () => (live ? new Date(scenarioNow.getTime() + (Date.now() - startedAt)) : new Date(scenarioNow.getTime()));

const THEMES = {
  dark: { '--primary-text-color': '#e1e1e1', '--secondary-text-color': '#9b9b9b', '--card-background-color': '#1c1c1c',
    '--secondary-background-color': '#282828', '--divider-color': 'rgba(225,225,225,.12)', '--primary-color': '#03a9f4',
    '--primary-background-color': '#111', '--disabled-text-color': '#6f6f6f' },
  light: { '--primary-text-color': '#212121', '--secondary-text-color': '#727272', '--card-background-color': '#ffffff',
    '--secondary-background-color': '#e5e5e5', '--divider-color': 'rgba(0,0,0,.12)', '--primary-color': '#03a9f4',
    '--primary-background-color': '#fafafa', '--disabled-text-color': '#bdbdbd' },
};

const VIEWS = ['hero', 'line', 'board', 'compact', 'next-only', 'full'];
const log = (...a) => { const el = document.getElementById('log'); if (el) el.textContent += a.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join(' ') + '\n'; console.info('[demo]', ...a); };

function mount(host, name, overrides = {}) {
  const sc = buildScenario(name);
  scenarioNow = sc.now;
  const tag = sc.config.type.replace('custom:', '');
  const card = document.createElement(tag);
  card.setConfig({ ...sc.config, ...overrides });
  card.hass = makeHass(sc, log, (new URLSearchParams(location.search).get('theme') || 'dark') === 'dark');
  host.appendChild(card);
  return card;
}

function frame(theme, width, title) {
  const f = document.createElement('section');
  f.className = 'frame';
  f.dataset.theme = theme;
  Object.entries(THEMES[theme]).forEach(([k, v]) => f.style.setProperty(k, v));
  f.style.width = `${width}px`;
  if (title) { const h = document.createElement('h3'); h.textContent = title; f.appendChild(h); }
  return f;
}

function run() {
  const root = document.getElementById('root');
  const theme = params.get('theme') || 'dark';
  const width = Number(params.get('width')) || 390;
  const scenario = params.get('scenario') || 'on-time';
  const view = params.get('view');
  document.body.dataset.theme = theme;
  document.body.style.background = THEMES[theme]['--primary-background-color'];

  if (params.get('all') === '1') {
    // Every scenario in one view
    Object.keys(SCENARIOS).forEach((name) => {
      const f = frame(theme, width, `${name}: ${SCENARIOS[name].note}`);
      mount(f, name, view ? { view } : {});
      root.appendChild(f);
    });
    return;
  }
  if (params.get('single') === '1') {
    const f = frame(theme, width);
    f.id = 'shot';
    mount(f, scenario, view ? { view } : {});
    root.appendChild(f);
    return;
  }
  // Default: one scenario across all views
  (view ? [view] : VIEWS).forEach((v) => {
    const f = frame(theme, width, v);
    mount(f, scenario, { view: v });
    root.appendChild(f);
  });
}

// Navigation
const nav = document.getElementById('nav');
if (nav) {
  nav.innerHTML = Object.keys(SCENARIOS).map((n) => `<a href="?scenario=${n}&theme=${params.get('theme') || 'dark'}">${n}</a>`).join('')
    + `<a href="?all=1&view=${params.get('view') || 'hero'}">all scenarios</a>`
    + `<a href="?scenario=${params.get('scenario') || 'on-time'}&theme=${(params.get('theme') || 'dark') === 'dark' ? 'light' : 'dark'}">toggle theme</a>`;
}
run();
