/**
 * Replaces modules/Utils.js of Lizmap for the code of the fork: only
 * Utils.fetchJSON is used (requests of the PROFILE service).
 *
 * The fork sends the profile requests to the OGC proxy of Lizmap
 * (lizUrls.wms). The official Lizmap Web Client does not relay them: they
 * are sent to the controller of this module instead
 * (lizElevationProfile.url), which relays them to QGIS Server in the same
 * way (access to the project, user headers for the layer rights).
 * @copyright 2026 S.Poudroux / Kheper 3D
 * @license MPL-2.0
 */

const PROFILE_REQUESTS = ['getelevationlayers', 'getelevationprofile'];

/**
 * Error of a request (same message as the HttpError of Lizmap).
 */
class HttpError extends Error {
    constructor(message, statusCode, resource, options) {
        super(message);
        this.name = 'HttpError';
        this.statusCode = statusCode;
        this.resource = resource;
        this.options = options;
    }
}

/**
 * URL to use for a request: the module controller for the profile
 * requests sent to the OGC proxy.
 * @param {string} resource - URL asked by the code of the fork
 * @param {object} [options] - fetch options
 * @returns {string} URL
 */
function resolveUrl(resource, options) {
    const config = globalThis.lizElevationProfile || {};
    const body = options && options.body;
    const request = body instanceof URLSearchParams ? (body.get('REQUEST') || '').toLowerCase() : '';

    if (config.url && resource === globalThis.lizUrls?.wms && PROFILE_REQUESTS.includes(request)) {
        return config.url;
    }

    return resource;
}

export class Utils {
    /**
     * Fetches a JSON resource (as Utils.fetchJSON of Lizmap).
     * @param {string} resource - URL
     * @param {object} [options] - fetch options
     * @returns {Promise<object>} The JSON answer
     * @throws {HttpError} If the answer is not successful or not JSON
     */
    static async fetchJSON(resource, options) {
        const url = resolveUrl(resource, options);
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new HttpError('HTTP error: ' + response.status, response.status, url, options);
        }

        const contentType = response.headers.get('Content-Type') || '';

        if (!contentType.includes('json')) {
            throw new HttpError('Invalid content type: ' + contentType, response.status, url, options);
        }

        return response.json();
    }
}
