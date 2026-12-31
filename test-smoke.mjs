// Headless smoke test: stub window/document/canvas, load client.js, run the factory, tick a few frames.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('./client.js', import.meta.url), 'utf8');
let loaded = null;
globalThis.window = globalThis;
globalThis.window.__ModuleLoader__ = { load(def) { loaded = def; } };
globalThis.window.innerWidth = 1280; globalThis.window.innerHeight = 720; globalThis.window.devicePixelRatio = 1;
globalThis.window.addEventListener = () => {}; globalThis.window.removeEventListener = () => {};
const ctxCalls = [];
const ctx2d = new Proxy({ createRadialGradient: (() => ({ addColorStop() {} })), measureText: ((t) => ({ width: String(t).length * 20 })) }, { get: (t, k) => (k in t ? t[k] : (t[k] = typeof k === 'string' && /^(fillStyle|strokeStyle|lineWidth|globalAlpha|globalCompositeOperation|shadowColor|shadowBlur)$/.test(k) ? 0 : () => {})), set: (t, k, v) => (t[k] = v, true) });
const fakeCanvas = { width: 0, height: 0, getContext: () => ctx2d, addEventListener() {}, removeEventListener() {} };
let rafCb = null;
globalThis.requestAnimationFrame = (cb) => { rafCb = cb; return 1; };
globalThis.cancelAnimationFrame = () => { rafCb = null; };
globalThis.performance = globalThis.performance || { now: () => Date.now() };
// Fake React
const fakeReact = { createElement: (type, props) => ({ type, props }), useRef: (v) => ({ current: v }), useEffect: (fn) => { fakeReact._effects = (fakeReact._effects || []).concat(fn); } };

// Load module
eval(src);
if (!loaded) throw new Error('loader not called');
if (loaded.id !== '@local/dsh-newyear-fireworks') throw new Error('wrong id ' + loaded.id);
const plugin = loaded.factory((name) => { if (name === 'react') return fakeReact; throw new Error('unexpected require ' + name); });
console.log('plugin keys:', Object.keys(plugin).join(','), 'inject:', JSON.stringify(plugin.inject));
const registrations = [];
plugin.apply({ slots: { inject(name, fn) { console.log('inject into', name); return fn(); }, register(opts, comp) { registrations.push({ opts, comp }); return () => {}; } } });
console.log('registrations:', registrations.length, registrations[0].opts.name, registrations[0].opts.id, 'order', registrations[0].opts.order);

// Render: call component, run effects
const el = registrations[0].comp();
console.log('element type:', el.type, 'style.position:', el.props.style.position, 'pointerEvents:', el.props.style.pointerEvents, 'zIndex:', el.props.style.zIndex);
el.props.ref.current = fakeCanvas;
for (const eff of fakeReact._effects) { const cleanup = eff(); fakeReact._cleanup = cleanup; }
console.log('effect ran, rafCb set:', typeof rafCb);
// Tick a few frames on a non-Jan-1 date: nothing should launch
for (let i = 0; i < 5; i++) rafCb();
const S = registrations[0].comp; // noop
// simulate: set the clock to New Year by monkeypatching Date
const RealDate = Date;
const fixed = new RealDate(2027, 0, 1, 0, 0, 0);
class FakeDate extends RealDate { constructor(...a) { if (a.length === 0) super(fixed.getTime()); else super(...a); } static now() { return fixed.getTime(); } }
globalThis.Date = FakeDate;
rafCb();
globalThis.Date = RealDate;
// run frames with fake performance advanced
let nowMs = 0; globalThis.performance = { now: () => nowMs };
// hooks are internal; just tick with real raf and count rockets via ctx calls: instead, call many rAF frames on fixed Date
for (let i = 0; i < 120; i++) { globalThis.Date = FakeDate; nowMs += 16; rafCb(); }
globalThis.Date = RealDate;
console.log('ticked 120 frames at new year without throwing');
// --- advance the clock through the finale window (26s..46s) and confirm the whale/year stage runs ---
let finRan = 0;
const origFillText = ctx2d.fillText;
ctx2d.fillText = function (txt) { if (txt === '2026' || txt === '2027') finRan++; return origFillText.apply(this, arguments); };
globalThis.Date = FakeDate;
for (let i = 0; i < 1700; i++) { nowMs += 16; rafCb(); }
globalThis.Date = RealDate;
console.log('finale text drawn:', finRan, finRan > 0 ? 'OK' : 'FAIL');
if (!finRan) throw new Error('finale (2026/2027) never rendered');

fakeReact._cleanup && fakeReact._cleanup();
console.log('cleanup ok');