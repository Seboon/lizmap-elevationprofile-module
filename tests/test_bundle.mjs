// Test of the built elevationProfile.js in a real OpenLayers map, with a
// minimal fake official Lizmap (bottom dock, lizMap.ol, mainLizmap,
// mainEventDispatcher) and simulated answers of the QGIS Server plugin.
//
//     npm run build && npm test
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const bundle = fs.readFileSync(path.join(root, 'elevationProfile/install/www/elevationprofile/js/elevationProfile.js'), 'utf8');

// --- page of the official Lizmap (map menu + bottom dock)
const dom = new JSDOM(`<!DOCTYPE html><body>
<div id="mapmenu"><ul class="nav-list"><li class="elevationprofile nav-bottomdock"><a href="#elevationprofile">P</a></li></ul></div>
<div id="map"></div>
<div id="bottom-dock"><div class="tabbable"><div id="bottom-dock-content" class="tab-content">
<div class="tab-pane" id="elevationprofile"><div id="elevationprofile-container"></div></div>
</div></div></div></body>`, { pretendToBeVisual: true, url: 'http://localhost/index.php/view/map?repository=repo&project=site' });
const { window } = dom;
for (const name of ['window', 'document', 'navigator', 'HTMLElement', 'customElements', 'Node', 'Event',
    'KeyboardEvent', 'MouseEvent', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
    if (!(name in globalThis) || ['window', 'document', 'navigator'].includes(name)) {
        Object.defineProperty(globalThis, name, { value: window[name], configurable: true, writable: true });
    }
}
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
window.ResizeObserver = globalThis.ResizeObserver;
globalThis.localStorage = window.localStorage;

const ol = {
    Feature: (await import('ol/Feature.js')).default,
    geom: { Point: (await import('ol/geom/Point.js')).default, LineString: (await import('ol/geom/LineString.js')).default },
    interaction: { Draw: (await import('ol/interaction/Draw.js')).default, Modify: (await import('ol/interaction/Modify.js')).default },
    layer: { Vector: (await import('ol/layer/Vector.js')).default },
    source: { Vector: (await import('ol/source/Vector.js')).default },
    proj: { transform: (await import('ol/proj.js')).transform },
    style: await import('ol/style.js'),
};
const OlMap = (await import('ol/Map.js')).default;
const View = (await import('ol/View.js')).default;

let failures = 0;
const check = (name, ok, detail = '') => {
    console.log((ok ? 'OK   ' : 'FAIL ') + name + (ok ? '' : `  [${JSON.stringify(detail)}]`));
    if (!ok) failures++;
};
const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms));

// --- Lizmap map (modules/map.js): an OpenLayers map with tool layers
const map = new OlMap({ view: new View({ projection: 'EPSG:3857', center: [0, 0], zoom: 10 }) });
map.addToolLayer = (layer) => map.addLayer(layer);
map.removeToolLayer = (layer) => map.removeLayer(layer);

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
const messages = [];
globalThis.lizMap = window.lizMap = {
    ol,
    mainLizmap: { map, popup: { active: true } },
    mainEventDispatcher: dispatcher,
    events: {
        on(obj) { for (const [k, f] of Object.entries(obj)) (lizEvents[k] ||= []).push(f); },
        trigger(name, e) { (lizEvents[name] || []).forEach((f) => f(e)); },
    },
    addMessage(text, type) {
        messages.push({ text, type });
        const el = document.createElement('div');
        return { attr: () => ({ 0: el }) };
    },
};
globalThis.lizUrls = window.lizUrls = { wms: '/index.php/lizmap/service', basepath: '/', params: { repository: 'repo', project: 'site' } };
globalThis.lizDict = window.lizDict = { 'measures.profile.title': 'Profil (Lizmap)' };
globalThis.lizElevationProfile = window.lizElevationProfile = {
    url: '/index.php/elevationprofile/service',
    dictionary: { 'measures.profile.title': 'Elevation profile', 'measures.profile.layers': 'Elevation layers', 'measures.profile.online': 'Online sources' },
};

// --- QGIS Server plugin, through the module controller
const requests = [];
globalThis.fetch = window.fetch = async (url, options) => {
    const p = Object.fromEntries(options.body);
    requests.push({ url, ...p });
    let data;
    if (p.REQUEST === 'GetElevationLayers') {
        data = { result: true, layers: [
            { id: 'mnt_1', name: 'mnt', title: 'MNT', group: ['Relief'], source: 'project', default_visible: true, symbology: 'fill_below', line_color: 'rgba(0,0,255,1)', fill_color: 'rgba(140,221,204,1)' },
            { id: 'copernicus_glo30', name: 'copernicus_glo30', title: 'Copernicus', group: [], source: 'online', default_visible: true, symbology: 'fill_below', line_color: 'rgba(214,39,40,1)', fill_color: 'rgba(214,39,40,1)', attribution: '© DLR' },
        ] };
    } else {
        const n = p.SAMPLES ? Number(p.SAMPLES) : 5;
        const x = Array.from({ length: n }, (_, i) => i * 250);
        data = {
            x, coords: x.map((d) => [d, 0]), vertices: [0, x[n - 1]], distance: 'ellipsoidal',
            profiles: p.LAYERS.split(',').map((id) => ({ id, name: id, title: id, y: x.map((d) => 100 + d / 100) })),
        };
    }
    return { ok: true, status: 200, headers: { get: () => 'application/json; charset=utf-8' }, json: async () => data };
};

// --- Plotly of the dataviz
const plotly = [];
globalThis.Plotly = window.Plotly = {
    newPlot: async (div, traces, layout) => {
        plotly.push({ call: 'newPlot', traces, layout });
        div.on = (name, fn) => { (div._handlers ||= {})[name] = fn; };
    },
    react: async (div, traces, layout) => plotly.push({ call: 'react', traces, layout }),
    restyle: async () => plotly.push({ call: 'restyle' }),
    relayout: async () => plotly.push({ call: 'relayout' }),
    purge: () => plotly.push({ call: 'purge' }),
    Plots: { resize: () => {} },
    Fx: { hover: () => plotly.push({ call: 'Fx.hover' }) },
};

// --- load the module, as Lizmap does (deferred script, then uicreated)
vm.runInThisContext(bundle, { filename: 'elevationProfile.js' });
check('nothing runs before uicreated', !globalThis.lizMap.mainLizmap.elevationProfile);
lizMap.events.trigger('uicreated');
const profile = lizMap.mainLizmap.elevationProfile;
check('module created on mainLizmap', !!profile && profile.active === false);
check('custom element defined', !!customElements.get('lizmap-elevation-profile'));
check('module texts added, Lizmap texts kept', lizDict['measures.profile.layers'] === 'Elevation layers' && lizDict['measures.profile.title'] === 'Profil (Lizmap)');

// --- open the bottom dock
lizMap.events.trigger('bottomdockopened', { id: 'elevationprofile' });
await wait(60);
const component = document.querySelector('#elevationprofile-container lizmap-elevation-profile');
check('component in the bottom dock', !!component);
check('body class for the dock style', document.body.classList.contains('elevationprofile-open'));
check('tool active', profile.active === true);
check('GetElevationLayers sent to the module controller', requests[0]?.url === '/index.php/elevationprofile/service' && requests[0].REQUEST === 'GetElevationLayers' && requests[0].repository === 'repo', requests[0]);
check('layers loaded', profile.layers.length === 2, profile.layers.length);
check('popup disabled', lizMap.mainLizmap.popup.active === false);
check('layer tree rendered', component.textContent.includes('MNT') && component.textContent.includes('Copernicus'), component.textContent.slice(0, 200));
const draw = map.getInteractions().getArray().find((i) => i instanceof ol.interaction.Draw);
check('Draw interaction on the map', !!draw);

// --- draw a line
draw.dispatchEvent({ type: 'drawstart', feature: new ol.Feature() });
const feature = new ol.Feature(new ol.geom.LineString([[0, 0], [1000, 0]]));
profile._vectorSource.addFeature(feature);
draw.dispatchEvent({ type: 'drawend', feature });
await wait(80);
const profileRequests = requests.filter((r) => r.REQUEST === 'GetElevationProfile');
check('project layer requested first', profileRequests[0]?.LAYERS === 'mnt_1' && profileRequests[0].GEOMETRY === '0,0;1000,0', profileRequests[0]);
check('Copernicus at the same points (SAMPLES)', profileRequests[1]?.LAYERS === 'copernicus_glo30' && profileRequests[1].SAMPLES === '5', profileRequests[1]);
check('profile with both layers', profile.profile && profile.profile.values.size === 2, profile.profile && [...profile.profile.values.keys()]);
const plot = plotly.filter((p) => p.call === 'newPlot').at(-1);
check('Plotly graph drawn', !!plot, plotly.map((p) => p.call));
check('two curves (fill below) on the graph', plot && plot.traces.filter((t) => t.fill && t.y && t.y.length === 5).length >= 2, plot && plot.traces.map((t) => [t.name, t.fill]));

// --- graph hover -> marker on the map
const graph = component._graphDiv;
check('graph hover handler registered', !!graph?._handlers?.plotly_hover);
const markerLayer = () => profile._graphHoverMarkerLayer;
graph._handlers.plotly_hover({ points: [{ pointNumber: 2, pointIndex: 2, curveNumber: 0, x: 500 }] });
await wait();
const markers = markerLayer()?.getSource().getFeatures() || [];
check('graph hover shows the point on the map', markers.length === 1 && markers[0].getGeometry().getCoordinates()[0] === 500, markers.map((f) => f.getGeometry().getCoordinates()));
graph._handlers.plotly_unhover?.();
await wait();
check('marker hidden after the hover', (markerLayer()?.getSource().getFeatures() || []).length === 0);

// --- no elevation layer -> the dock is closed
let clicked = false;
document.querySelector('#mapmenu a').addEventListener('click', () => { clicked = true; });
dispatcher.dispatch('measures.profile.unavailable');
check('unavailable closes the dock (menu click)', clicked);

// --- close the bottom dock
lizMap.events.trigger('bottomdockclosed', { id: 'elevationprofile' });
await wait();
check('tool inactive', profile.active === false);
check('component removed', !document.querySelector('lizmap-elevation-profile'));
check('body class removed', !document.body.classList.contains('elevationprofile-open'));
check('popup restored', lizMap.mainLizmap.popup.active === true);
check('Draw interaction removed', !map.getInteractions().getArray().some((i) => i instanceof ol.interaction.Draw));
check('no error message', messages.length === 0, messages);

console.log(`\n${failures} failure(s)`);
process.exit(failures ? 1 : 0);
