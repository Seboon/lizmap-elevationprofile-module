# Illustrations of the documentation

Screenshots and diagrams of the documentation of this module and of the
[Elevation Profile Server](https://github.com/Seboon/elevationProfileServer) QGIS Server plugin.

## Screenshots of the tool

`page.html` + `harness.js` run the **real tool** (the built `elevationProfile.js` of this module, the
Plotly of Lizmap, an OpenLayers map) in a page that imitates the Lizmap map, on a synthetic DEM, with
the answers of the QGIS Server plugin computed in the page. `shoot.mjs` drives it in Chrome like a
user (draws and edits lines, hovers the graph and the map, changes styles, collapses and widens
the layer panel, draws a line with no data…) and takes the screenshots `t_*`, in French and in
English. The page also has a no-data zone ("sea") and can slow down the online source
(`window.slowOnline`) to show the spinner.

```bash
npm install
cp ../../elevationProfile/install/www/elevationprofile/js/elevationProfile.js .
mkdir -p css img assets/js/dataviz
cp ../../elevationProfile/install/www/elevationprofile/css/elevationProfile.css node_modules/ol/ol.css css/
cp ../../elevationProfile/install/www/elevationprofile/img/*.svg img/
cp <lizmap>/lizmap/www/assets/js/dataviz/plotly-custom.min.js assets/js/dataviz/   # Plotly of Lizmap
# texts of the tool: dict.json = {"fr": {...}, "en": {...}} from ../../elevationProfile/locales/
npx esbuild harness.js --bundle --format=iife --loader:.json=json --outfile=harness.bundle.js
python3 -m http.server 8765 --bind 127.0.0.1 &
node shoot2.mjs out   # needs Chrome (/usr/bin/google-chrome)
```

## Diagrams

```bash
python3 diagrams.py diag    # matplotlib
```

The pictures are copied into `help/source/_static/img/` (and `lizmap_tool_*.png`, `architecture_*`,
`sampling_*`, `symbology_*`, `two_steps_*` into the documentation of the plugin).

## Screenshots of the tool (t_*.png)

The t_*.png pictures now come from a real Lizmap map: the Tabo archaeological site
(Sudan), with its drone DTM (Tabo_DEM), the SRTM (Tabo_DEM_SRTM) and Copernicus GLO-30,
captured in French and English at 1024×680 and cropped. The synthetic harness
(harness.js, page.html, shoot2.mjs) is kept only to redo pictures without a server.
