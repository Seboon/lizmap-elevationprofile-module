<?php

/**
 * Request of the PROFILE service of the Elevation Profile Server QGIS Server plugin.
 *
 * @author    Sébastien Poudroux - Kheper 3D
 * @copyright 2026 Sébastien Poudroux - Kheper 3D
 * @license   MPL-2.0
 */

namespace ElevationProfile;

use Lizmap\Request\OGCResponse;
use Lizmap\Request\WMSRequest;

/**
 * GetElevationLayers and GetElevationProfile, relayed to QGIS Server by the
 * Lizmap request classes: same QGIS Server URL, same project (MAP) and,
 * above all, same user headers (X-Lizmap-User, X-Lizmap-User-Groups) as the
 * map requests, so that QGIS Server applies the layer access rights of
 * Lizmap (lizmap_server plugin).
 *
 * The requests are sent as SERVICE=WMS: the filter of the QGIS Server
 * plugin renames them into its PROFILE service.
 */
class ProfileRequest extends WMSRequest
{
    /**
     * Elevation layers of the project readable by the user (JSON).
     *
     * @return OGCResponse
     */
    protected function process_getelevationlayers()
    {
        return $this->request(true);
    }

    /**
     * Elevation profile along a line (JSON). Sent to QGIS Server as POST, as
     * the GEOMETRY parameter can be long.
     *
     * @return OGCResponse
     */
    protected function process_getelevationprofile()
    {
        return $this->request(true);
    }
}
