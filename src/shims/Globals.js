/**
 * Replaces modules/Globals.js of Lizmap for the code of the fork: the
 * official Lizmap Web Client exposes the same objects on the global lizMap
 * object (lizMap.mainLizmap, lizMap.mainEventDispatcher).
 *
 * They are read when they are used (not when this file is loaded), as they
 * only exist once the Lizmap configuration is loaded.
 * @copyright 2026 S.Poudroux / Kheper 3D
 * @license MPL-2.0
 */

const lazy = (name) => new Proxy({}, {
    get(target, property) {
        const object = globalThis.lizMap[name];
        const value = object[property];

        return typeof value === 'function' ? value.bind(object) : value;
    },
    set(target, property, value) {
        globalThis.lizMap[name][property] = value;

        return true;
    },
    has(target, property) {
        return property in globalThis.lizMap[name];
    },
});

export const mainLizmap = lazy('mainLizmap');
export const mainEventDispatcher = lazy('mainEventDispatcher');
