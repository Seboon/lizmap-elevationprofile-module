/**
 * Entry point of the elevationProfile Lizmap module.
 *
 * The elevation profile tool is the one of the Lizmap fork
 * Seboon/lizmap-web-client (src/fork/, unchanged): the ElevationProfile
 * module (map side: lines, requests, state) and the
 * <lizmap-elevation-profile> component (layer tree and graph).
 *
 * Here they are plugged into the official Lizmap Web Client: the component
 * is shown in the bottom dock, opened by the "Elevation profile" button of
 * the map menu, and the tool is active while it is open.
 *
 * This file is run on the "uicreated" event of Lizmap (see build.mjs), when
 * lizMap.ol, lizMap.mainLizmap and lizMap.mainEventDispatcher exist.
 * @copyright 2026 S.Poudroux / Kheper 3D
 * @license MPL-2.0
 */

import ElevationProfile from './fork/modules/measures/ElevationProfile.js';
import ElevationProfileComponent from './fork/components/measures/ElevationProfile.js';

const DOCK_ID = 'elevationprofile';
const OPEN_CLASS = 'elevationprofile-open';

const lizMap = globalThis.lizMap;
const mainLizmap = lizMap.mainLizmap;
const config = globalThis.lizElevationProfile || {};

// Texts of the tool (the keys of the fork), added to the Lizmap dictionary
// when it does not have them.
globalThis.lizDict = globalThis.lizDict || {};
for (const [key, value] of Object.entries(config.dictionary || {})) {
    if (!(key in globalThis.lizDict)) {
        globalThis.lizDict[key] = value;
    }
}

if (!window.customElements.get('lizmap-elevation-profile')) {
    window.customElements.define('lizmap-elevation-profile', ElevationProfileComponent);
}

mainLizmap.elevationProfile = new ElevationProfile(mainLizmap.map, lizMap);

const container = () => document.getElementById('elevationprofile-container');
const menuLink = () => document.querySelector(`#mapmenu li.nav-bottomdock > a[href="#${DOCK_ID}"]`);

/**
 * Opens the tool: the component is added before the module is activated,
 * so that it receives the list of the elevation layers.
 */
function open() {
    const target = container();

    if (!target || mainLizmap.elevationProfile.active) {
        return;
    }

    document.body.classList.add(OPEN_CLASS);
    target.replaceChildren(document.createElement('lizmap-elevation-profile'));
    mainLizmap.elevationProfile.activate();
}

/**
 * Closes the tool: lines removed from the map, component removed.
 */
function close() {
    if (!mainLizmap.elevationProfile.active) {
        return;
    }

    mainLizmap.elevationProfile.deactivate();
    container()?.replaceChildren();
    document.body.classList.remove(OPEN_CLASS);
}

lizMap.events.on({
    bottomdockopened: (event) => {
        if (event.id === DOCK_ID) {
            open();
        } else {
            close();
        }
    },
    bottomdockclosed: (event) => {
        if (event.id === DOCK_ID) {
            close();
        }
    },
});

// No elevation layer available: the dock is closed (as the fork closes the
// window of the profile).
lizMap.mainEventDispatcher.addListener(() => {
    if (mainLizmap.elevationProfile.active) {
        menuLink()?.click();
    }
}, 'measures.profile.unavailable');
