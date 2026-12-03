// Documentation screenshots of every function of the elevation profile tool.
// usage: node shoot2.mjs <output dir>   (demo page served on 127.0.0.1:8765)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });

const MAIN = [[500, 1650], [1500, 1350], [2250, 1650], [3200, 900]];
const SECOND = [[2700, 1880], [3650, 1480]];
const SEA = [[3480, 720], [3800, 860]];

for (const lang of ['fr', 'en']) {
    const page = await browser.newPage({ viewport: { width: 1100, height: 780 } });
    page.on('pageerror', (e) => console.log('pageerror', lang, e.message));
    await page.goto(`http://127.0.0.1:8765/page.html?lang=${lang}`);
    await page.waitForFunction(() => window.ready === true);
    await page.evaluate(() => window.openProfile());
    await page.waitForTimeout(900);

    const wait = (ms) => page.waitForTimeout(ms);
    const file = (name) => path.join(out, `${name}_${lang}.png`);
    const box = async (sel) => (await page.locator(sel).first().boundingBox());
    const px = (x, y) => page.evaluate(([cx, cy]) => {
        const p = window.demoMap.getPixelFromCoordinate([cx, cy]);
        const r = document.getElementById('map').getBoundingClientRect();
        return [r.left + p[0], r.top + p[1]];
    }, [x, y]);
    const full = (name) => page.screenshot({ path: file(name) });
    const clip = async (name, sel, extra = {}) => {
        const b = await box(sel);
        await page.screenshot({ path: file(name), clip: { x: b.x, y: b.y, width: extra.width ?? b.width, height: extra.height ?? b.height } });
    };
    // crop of the map around a map coordinate
    const mapCrop = async (name, [x, y], w = 620, h = 330) => {
        const m = await box('#map');
        const [cx, cy] = await px(x, y);
        const left = Math.max(m.x, Math.min(cx - w / 2, m.x + m.width - w));
        const top = Math.max(m.y, Math.min(cy - h / 2, m.y + m.height - h));
        await page.screenshot({ path: file(name), clip: { x: left, y: top, width: w, height: h } });
    };
    const hover = async (x, y) => {
        const [hx, hy] = await px(x, y);
        await page.mouse.move(hx, hy, { steps: 5 });
        await wait(350);
        await page.mouse.move(hx + 1, hy, { steps: 1 });
        await wait(350);
        await page.mouse.move(hx, hy, { steps: 1 });
        await wait(450);
    };
    const click = async (x, y) => { const [cx, cy] = await px(x, y); await page.mouse.click(cx, cy); await wait(200); };
    const dbl = async (x, y) => { const [cx, cy] = await px(x, y); await page.mouse.move(cx, cy, { steps: 3 }); await page.mouse.dblclick(cx, cy); await wait(200); };
    const layerRow = (title) => page.locator('.elevation-profile-tree-layer', { hasText: title });
    const T = (fr, en) => (lang === 'fr' ? fr : en);
    const dict = await page.evaluate(() => window.lizDict);
    const leaveMap = async () => { const g = await box('.elevation-profile-layers'); await page.mouse.move(g.x + 5, g.y + g.height - 5); await wait(300); };

    // ---- 1. tool open, nothing drawn
    await full('t_open');

    // ---- 2. main line, with a slow online source: project layers first, Copernicus still loading
    await page.evaluate(() => { window.slowOnline = true; });
    for (const [x, y] of MAIN.slice(0, -1)) {
        await hover(x, y);
        await click(x, y);
    }
    await dbl(...MAIN.at(-1));
    await wait(900);
    await leaveMap();
    await clip('t_loading', '#bottom-dock');
    await wait(4300);
    await page.evaluate(() => { window.slowOnline = false; });

    // ---- 3. drawing a second line: sketch, live length and help
    await hover(...SECOND[0]);
    await click(...SECOND[0]);
    const [sx, sy] = await px(3050, 1560);
    await page.mouse.move(sx, sy, { steps: 8 });
    await wait(600);
    await clip('t_drawing', '#map');
    await dbl(...SECOND[1]);
    await wait(1800);

    // ---- 4. hovering the inactive (main) line: highlighted, "click to select"
    await hover(1000, 1500);
    await mapCrop('t_inactive_hover', [1000, 1500]);

    // make the main line active again
    await click(1000, 1500);
    await wait(1800);

    // ---- 5. overview: graph hovered, point on the map
    const g = await box('.elevation-profile-graph-host');
    await page.mouse.move(g.x + g.width * 0.47, g.y + g.height * 0.45, { steps: 6 });
    await wait(600);
    await full('t_overview');
    // ---- 6. the cursor of the graph, close-up
    await clip('t_cursor', '.elevation-profile-graph-host');

    // ---- 7. map hover -> cursor of the graph
    await hover(2700, 1295);
    await full('t_map_hover');

    // ---- 8. hovering the active line: insert a vertex
    await hover(1875, 1500);
    await mapCrop('t_insert', [1875, 1500]);

    // ---- 9. hovering a vertex: drag / delete
    await hover(...MAIN[1]);
    await mapCrop('t_vertex', MAIN[1]);

    // ---- 10. dragging a vertex
    const [vx, vy] = await px(...MAIN[1]);
    await page.mouse.down();
    await page.mouse.move(vx + 40, vy + 45, { steps: 10 });
    await wait(400);
    await mapCrop('t_drag', [1600, 1250]);
    await page.mouse.move(vx, vy, { steps: 10 });
    await page.mouse.up();
    await wait(1800);

    // ---- 11. nodes hidden on the map and on the graph
    await leaveMap();
    const nodesButton = page.locator(`.modebar-btn[data-title="${dict['measures.profile.toggleNodes']}"]`);
    // toolbar of the graph, close-up (shown when the graph is hovered)
    await page.mouse.move(g.x + g.width * 0.5, g.y + g.height * 0.5);
    await wait(400);
    const mb = await box('.modebar');
    await page.screenshot({ path: file('t_modebar'), clip: { x: mb.x - 12, y: mb.y - 6, width: mb.width + 24, height: mb.height + 12 } });
    await nodesButton.click();
    await wait(500);
    await leaveMap();
    await full('t_nodes_hidden');
    await nodesButton.click();
    await wait(400);

    // ---- 12. lengths of the segments off
    await page.locator('input.elevation-profile-segments').uncheck();
    await wait(400);
    await clip('t_segments_off', '#map');
    await page.locator('input.elevation-profile-segments').check();
    await wait(300);

    // ---- 13. layer tree: one layer of a group unchecked -> half-checked groups
    await layerRow(T('MNS LiDAR', 'LiDAR DSM')).locator('input').uncheck();
    await wait(1200);
    await leaveMap();
    await clip('t_tree', '#bottom-dock');
    await layerRow(T('MNS LiDAR', 'LiDAR DSM')).locator('input').check();
    await wait(1200);

    // ---- 14. no layer checked
    const lidar = page.locator('.elevation-profile-tree-group > label', { hasText: 'LiDAR 2024' }).locator('input');
    await lidar.uncheck();
    await layerRow('Copernicus').locator('input').uncheck();
    await wait(600);
    await clip('t_no_layer', '#bottom-dock');
    await lidar.check();
    await layerRow('Copernicus').locator('input').check();
    await wait(1500);

    // ---- 15. style editor, QGIS style
    await layerRow(T('MNT LiDAR', 'LiDAR DTM')).locator('.elevation-profile-swatch-button').click();
    await wait(400);
    await clip('t_style_qgis', '#bottom-dock', { width: 640 });
    // ---- 16. style changed: fill opacity 80 %, then the line color of the DSM
    await page.evaluate(() => {
        const range = document.querySelector('.elevation-profile-style input[type="range"]');
        range.value = '80';
        range.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await wait(400);
    await layerRow(T('MNS LiDAR', 'LiDAR DSM')).locator('.elevation-profile-swatch-button').click();
    await wait(300);
    await page.evaluate(() => {
        const color = document.querySelector('.elevation-profile-style input[type="color"]');
        color.value = '#e67e22';
        color.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await wait(500);
    await leaveMap();
    await clip('t_style_changed', '#bottom-dock');
    // ---- 17. representation "fill above" for the DSM (fill fields shown)
    await page.locator('.elevation-profile-style select').selectOption('fill_above');
    await wait(500);
    await clip('t_style_fill_above', '#bottom-dock');
    // back to the QGIS style
    await page.locator('.elevation-profile-style-reset').click();
    await wait(300);
    await layerRow(T('MNT LiDAR', 'LiDAR DTM')).locator('.elevation-profile-swatch-button').click();
    await wait(300);
    await page.locator('.elevation-profile-style-reset').click();
    await wait(300);
    await layerRow(T('MNT LiDAR', 'LiDAR DTM')).locator('.elevation-profile-swatch-button').click();
    await wait(400);

    // ---- 18. widening the layer panel with the splitter
    const sp = await box('.elevation-profile-splitter');
    await page.mouse.move(sp.x + sp.width / 2, sp.y + sp.height / 2);
    await page.mouse.down();
    await page.mouse.move(sp.x + sp.width / 2 + 140, sp.y + sp.height / 2, { steps: 10 });
    await wait(500);
    await clip('t_splitter', '#bottom-dock');
    await page.mouse.up();
    await page.locator('.elevation-profile-splitter').dblclick();
    await wait(400);

    // ---- 19. layer panel collapsed
    await page.click('.elevation-profile-layers-toggle');
    await wait(600);
    await clip('t_collapsed', '#bottom-dock');
    await page.click('.elevation-profile-layers-toggle');
    await wait(400);

    // ---- 20. a line with no elevation data
    await hover(...SEA[0]);
    await click(...SEA[0]);
    await dbl(...SEA[1]);
    await wait(700);
    await clip('t_no_data', '#map');
    await wait(2500);

    await page.close();
}
await browser.close();
console.log('done');
