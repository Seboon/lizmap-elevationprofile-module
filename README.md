# Elevation profile – Lizmap module

Lizmap Web Client module adding the **elevation profile** tool of the Lizmap fork
[Seboon/lizmap-web-client](https://github.com/Seboon/lizmap-web-client) to the official Lizmap, in
the **bottom dock**: draw lines on the map and get the profile of the elevation layers of the QGIS
project (and of the worldwide Copernicus GLO-30 model), several curves superposed, with the profile
symbology and colours set in QGIS Desktop.

**Documentation (French / English): https://seboon.github.io/lizmap-elevationprofile-module/**
(sources in `help/`).

The profiles are computed by the **[Elevation Profile Server](https://github.com/Seboon/elevationProfileServer)
QGIS Server plugin**, which must be installed on the QGIS Server used by Lizmap. This module shows
the tool and relays its requests to QGIS Server with the Lizmap user identity, so that the layer
access rights apply.

Compatible with **Lizmap Web Client 3.9 and 3.10**. Not needed with the fork, which has the same
tool in its *Measure* menu.

## Features

Those of the fork, unchanged:

- several elevation layers on one graph, sampled at the same points, in the order of the QGIS layer
  tree with their groups; online Copernicus GLO-30 source with its attribution;
- QGIS profile symbology (line, fill below, fill above) and colours, which can be changed in the
  WebGIS (remembered per project in the browser);
- several lines on the map: move, insert and delete vertices, choose the active line, keyboard
  (Escape, Backspace, Delete);
- graph and map hover synchronised, nodes of the line on the graph, length of the line and of its
  segments on the map, help next to the pointer;
- collapsible and resizable layer panel.

## Installation

Short version (see the documentation for details):

```bash
# copy the elevationProfile folder of the release zip into lizmap/lizmap-modules/, then:
php lizmap/install/configurator.php elevationProfile
php lizmap/install/installer.php
./lizmap/install/clean_vartmp.sh
sudo ./lizmap/install/set_rights.sh www-data www-data
```

With Composer:

```bash
cp -n lizmap/my-packages/composer.json.dist lizmap/my-packages/composer.json
composer config --working-dir=lizmap/my-packages repositories.elevationprofile vcs https://github.com/Seboon/lizmap-elevationprofile-module
composer require --working-dir=lizmap/my-packages "seboon/lizmap-elevationprofile-module"
```

then the four commands above.

## Repository layout

```text
elevationProfile/          the Jelix module (what is installed in Lizmap)
  classes/                 listener: button, bottom dock, JS/CSS, texts
  controllers/             relay of the requests to QGIS Server
  lib/ProfileRequest.php   request classes of Lizmap, with the two profile requests
  locales/                 texts of the tool (keys of the fork), one folder per language
  install/www/             built JavaScript, CSS and icons, copied into lizmap/www/elevationprofile/
src/
  fork/                    code of the fork, unchanged (see src/fork/README.md)
  shims/                   replacements of modules/Globals.js and modules/Utils.js of Lizmap
  index.js                 plugs the tool into the bottom dock of the official Lizmap
build.mjs                  builds install/www/elevationprofile/js/elevationProfile.js
tests/test_bundle.mjs      test of the built JavaScript (real OpenLayers, fake Lizmap)
help/                      documentation (Sphinx, French and English), build_doc.py, illustrations/
```

## Development

```bash
npm install
npm run build     # src/ -> elevationProfile/install/www/elevationprofile/js/elevationProfile.js
npm test
```

The built JavaScript is committed, so that the module can be installed without Node.js. The
release workflow checks that it is up to date.

Documentation:

```bash
pip install -r help/requirements.txt
python help/build_doc.py           # -> help/build/html/
```

## License

Mozilla Public License 2.0, like Lizmap Web Client. The built JavaScript includes lit-html
(BSD-3-Clause, Google LLC).

## Author

Sébastien Poudroux – Kheper 3D – sebastien.poudroux@kheper3d.com
