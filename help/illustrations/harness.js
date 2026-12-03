// Demonstration page for the documentation screenshots: the real tool
// (built module bundle, Plotly of Lizmap, OpenLayers map) on a synthetic
// DEM, with the answers of the QGIS Server plugin computed in the page.
import Map from 'ol/Map.js';
import View from 'ol/View.js';
import Feature from 'ol/Feature.js';
import Point from 'ol/geom/Point.js';
import LineString from 'ol/geom/LineString.js';
import Draw from 'ol/interaction/Draw.js';
import Modify from 'ol/interaction/Modify.js';
import VectorLayer from 'ol/layer/Vector.js';
import ImageLayer from 'ol/layer/Image.js';
import VectorSource from 'ol/source/Vector.js';
import ImageStatic from 'ol/source/ImageStatic.js';
import Projection from 'ol/proj/Projection.js';
import { transform } from 'ol/proj.js';
import * as style from 'ol/style.js';
import dictionaries from './dict.json';

const params = new URLSearchParams(location.search);
const lang = params.get('lang') || 'fr';
const W = 4000, H = 2400; // metres

// ---------- synthetic terrain (metres)
const hill = (x, y, cx, cy, r, h) => h * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * r * r));
function terrain(x, y) {
    let z = 180 + 0.012 * x;
    z += hill(x, y, 900, 1500, 420, 95) + hill(x, y, 2900, 700, 520, 120) + hill(x, y, 3300, 1900, 350, 70);
    z += 6 * Math.sin(x / 190) * Math.cos(y / 230) + 3 * Math.sin((x + y) / 97);
    // river valley
    const river = 1150 + 260 * Math.sin(x / 700);
    z -= 38 * Math.exp(-((y - river) ** 2) / (2 * 140 * 140));
    return z;
}
// pseudo-random value in [0, 1[ for a cell
const rnd = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
const village = (x, y) => x > 1750 && x < 2300 && y > 1420 && y < 1820;
function building(x, y) {
    if (!village(x, y)) return 0;
    const i = Math.floor(x / 38), j = Math.floor(y / 38);
    if (rnd(i, j) > 0.45) return 0;
    const fx = x / 38 - i, fy = y / 38 - j;
    return fx > 0.18 && fx < 0.82 && fy > 0.2 && fy < 0.8 ? 6 + 5 * rnd(j, i) : 0;
}
const woodness = (x, y) => hill(x, y, 2900, 700, 430, 1) - 0.32;
const wood = (x, y) => woodness(x, y) > 0;
function canopy(x, y) {
    if (!wood(x, y)) return 0;
    const i = Math.floor(x / 22), j = Math.floor(y / 22);
    return Math.min(1, woodness(x, y) * 8) * (14 + 5 * rnd(i, j));
}
const surface = (x, y) => terrain(x, y) + building(x, y) + canopy(x, y);
// "sea" in the lower right corner: no value in any layer
const sea = (x, y) => (x - 3900) ** 2 / (520 ** 2) + (y - 650) ** 2 / (330 ** 2) < 1;
// Copernicus-like: 30 m grid, bilinear, surface smoothed
function coarse(x, y) {
    const g = 30, i = Math.floor(x / g), j = Math.floor(y / g), fx = x / g - i, fy = y / g - j;
    const v = (a, b) => terrain(a * g, b * g) + 0.5 * (canopy(a * g, b * g) + building(a * g, b * g)) + 1.2;
    return (1 - fx) * (1 - fy) * v(i, j) + fx * (1 - fy) * v(i + 1, j) + (1 - fx) * fy * v(i, j + 1) + fx * fy * v(i + 1, j + 1);
}
const older = (x, y) => terrain(Math.round(x / 5) * 5, Math.round(y / 5) * 5) - 0.6;

// ---------- hillshade background
function hillshadeUrl() {
    const cw = 1600, ch = 960;
    const canvas = document.createElement('canvas');
    canvas.width = cw; canvas.height = ch;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(cw, ch);
    const sx = W / cw, sy = H / ch;
    for (let j = 0; j < ch; j++) {
        for (let i = 0; i < cw; i++) {
            const x = i * sx, y = H - j * sy;
            const z = surface(x, y);
            const shadeZ = (a, b) => terrain(a, b) + building(a, b) + 0.25 * canopy(a, b);
            const dzdx = (shadeZ(x + sx, y) - shadeZ(x - sx, y)) / (2 * sx);
            const dzdy = (shadeZ(x, y + sy) - shadeZ(x, y - sy)) / (2 * sy);
            const shade = Math.max(0, Math.min(1, 0.72 - 1.6 * dzdx + 1.6 * dzdy));
            const t = Math.max(0, Math.min(1, (z - 150) / 220));
            let r = 120 + 110 * t, g = 165 + 60 * t, b = 110 + 60 * t;
            if (wood(x, y)) { const k = 0.93 + 0.07 * rnd(Math.floor(x / 22), Math.floor(y / 22)); r = 78 * k; g = 128 * k; b = 66 * k; }
            if (building(x, y) > 0) { r = 196; g = 120; b = 96; }
            const river = 1150 + 260 * Math.sin(x / 700);
            if (Math.abs(y - river) < 9) { r = 90; g = 150; b = 215; }
            if (sea(x, y)) { r = 120; g = 170; b = 215; }
            const k = 0.45 + 0.75 * shade;
            const p = (j * cw + i) * 4;
            img.data[p] = r * k; img.data[p + 1] = g * k; img.data[p + 2] = b * k; img.data[p + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
}

// ---------- map
const projection = new Projection({ code: 'EPSG:2154', units: 'm', extent: [0, 0, W, H] });
const map = new Map({
    target: 'map',
    layers: [new ImageLayer({ source: new ImageStatic({ url: hillshadeUrl(), imageExtent: [0, 0, W, H], projection }) })],
    view: new View({ projection, center: [W / 2, H / 2 + 120], zoom: 2, extent: [0, 0, W, H], constrainOnlyCenter: true }),
});
map.getView().fit([150, 350, W - 150, H - 150], { size: map.getSize() });
map.addToolLayer = (layer) => { layer.setZIndex(1000); map.addLayer(layer); };
map.removeToolLayer = (layer) => map.removeLayer(layer);

// ---------- fake Lizmap
const listeners = {};
const dispatcher = {
    addListener(fn, type) { (listeners[type] ||= []).push(fn); },
    removeListener(fn, type) { listeners[type] = (listeners[type] || []).filter((f) => f !== fn); },
    dispatch(event) {
        const e = typeof event === 'string' ? { type: event } : event;
        (listeners[e.type] || []).slice().forEach((fn) => fn(e));
    },
};
const lizEvents = {};
window.lizMap = {
    ol: {
        Feature, geom: { Point, LineString }, interaction: { Draw, Modify },
        layer: { Vector: VectorLayer }, source: { Vector: VectorSource }, proj: { transform }, style,
    },
    mainLizmap: { map, popup: { active: true } },
    mainEventDispatcher: dispatcher,
    events: {
        on(obj) { for (const [k, f] of Object.entries(obj)) (lizEvents[k] ||= []).push(f); },
        triggerEvent(name, e) { (lizEvents[name] || []).forEach((f) => f(e)); },
    },
    addMessage(text, type) {
        const el = document.createElement('div');
        el.className = `alert alert-${type}`;
        el.textContent = text;
        document.getElementById('message').append(el);
        return { attr: () => ({ 0: el }) };
    },
};
window.lizUrls = { wms: '/lizmap/service', basepath: './', params: { repository: 'demo', project: 'vallee' } };
window.lizDict = {};
window.lizElevationProfile = { url: '/elevationprofile/service', dictionary: dictionaries[lang] };

// ---------- fake QGIS Server plugin
const T = (fr, en) => (lang === 'fr' ? fr : en);
const LAYERS = [
    { id: 'mnt_lidar', name: 'mnt_lidar', title: T('MNT LiDAR 1 m', 'LiDAR DTM 1 m'), group: [T('Relief', 'Relief'), 'LiDAR 2024'], source: 'project', default_visible: true, symbology: 'fill_below', line_color: 'rgba(122,84,40,1)', fill_color: 'rgba(205,170,120,1)', fn: terrain },
    { id: 'mns_lidar', name: 'mns_lidar', title: T('MNS LiDAR 50 cm', 'LiDAR DSM 50 cm'), group: [T('Relief', 'Relief'), 'LiDAR 2024'], source: 'project', default_visible: true, symbology: 'line', line_color: 'rgba(34,139,34,1)', fill_color: null, fn: surface },
    { id: 'mnt_2010', name: 'mnt_2010', title: T('MNT 5 m (2010)', 'DTM 5 m (2010)'), group: [T('Relief', 'Relief'), T('Archives', 'Archives')], source: 'project', default_visible: false, symbology: 'line', line_color: 'rgba(30,90,200,1)', fill_color: null, fn: older },
    { id: 'copernicus_glo30', name: 'copernicus_glo30', title: 'Copernicus GLO-30 (DSM, online)', group: [], source: 'online', default_visible: true, symbology: 'line', line_color: 'rgba(214,39,40,1)', fill_color: 'rgba(214,39,40,1)', fn: coarse, attribution: '© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved' },
];
window.fetch = async (url, options) => {
    const p = Object.fromEntries(options.body);
    let data;
    if (p.REQUEST === 'GetElevationLayers') {
        data = { result: true, layers: LAYERS.map(({ fn, ...l }) => l) };
    } else {
        const verts = p.GEOMETRY.split(';').map((s) => s.split(',').map(Number));
        const cum = [0];
        for (let i = 1; i < verts.length; i++) cum.push(cum[i - 1] + Math.hypot(verts[i][0] - verts[i - 1][0], verts[i][1] - verts[i - 1][1]));
        const total = cum.at(-1);
        const n = p.SAMPLES ? Number(p.SAMPLES) : Math.min(2000, Math.max(2, Math.round(total) + 1));
        const x = [], coords = [];
        for (let k = 0; k < n; k++) {
            const d = (total * k) / (n - 1);
            let s = 1;
            while (s < cum.length - 1 && cum[s] < d) s++;
            const t = (d - cum[s - 1]) / ((cum[s] - cum[s - 1]) || 1);
            coords.push([verts[s - 1][0] + t * (verts[s][0] - verts[s - 1][0]), verts[s - 1][1] + t * (verts[s][1] - verts[s - 1][1])]);
            x.push(Math.round(d * 100) / 100);
        }
        const ids = p.LAYERS.split(',');
        await new Promise((r) => setTimeout(r, ids.includes('copernicus_glo30') ? (window.slowOnline ? 4000 : 400) : 150));
        data = {
            x, coords, vertices: cum, distance: 'planar',
            profiles: ids.map((id) => {
                const l = LAYERS.find((layer) => layer.id === id);
                return { id, name: l.name, title: l.title, y: coords.map(([cx, cy]) => (sea(cx, cy) ? null : Math.round(l.fn(cx, cy) * 100) / 100)) };
            }),
        };
    }
    return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => data };
};

// ---------- start, as Lizmap does
window.openProfile = () => {
    document.querySelector('#mapmenu li.elevationprofile').classList.add('active');
    document.getElementById('bottom-dock').style.display = 'block';
    document.getElementById('elevationprofile').classList.add('active');
    map.updateSize();
    lizMap.events.triggerEvent('bottomdockopened', { id: 'elevationprofile' });
    setTimeout(() => map.updateSize(), 50);
};
window.demoMap = map;
const script = document.createElement('script');
script.src = 'elevationProfile.js';
script.onload = () => {
    lizMap.events.triggerEvent('uicreated', {});
    window.ready = true;
};
document.body.append(script);
