<?php

/**
 * Relay of the requests of the elevation profile panel to the
 * Elevation Profile Server QGIS Server plugin.
 *
 * @author    Sébastien Poudroux - Kheper 3D
 * @copyright 2026 Sébastien Poudroux - Kheper 3D
 * @license   MPL-2.0
 */

use ElevationProfile\ProfileRequest;
use Lizmap\Project\UnknownLizmapProjectException;
use Lizmap\Request\Proxy;

class serviceCtrl extends jController
{
    /**
     * Parameters passed on to QGIS Server (the others are dropped).
     */
    protected const RELAYED_PARAMETERS = array('layers', 'layer', 'geometry', 'crs', 'samples');

    /**
     * GetElevationLayers or GetElevationProfile.
     *
     * @urlparam string $repository Lizmap repository
     * @urlparam string $project    Lizmap project
     * @urlparam string $REQUEST    GetElevationLayers or GetElevationProfile
     *
     * Other parameters: see the README of the QGIS Server plugin.
     *
     * @return jResponseBinary JSON answer of the plugin, or a JSON error
     */
    public function index()
    {
        $params = Proxy::normalizeParams(jApp::coord()->request->params);

        $request = strtolower($params['request'] ?? '');
        if (!in_array($request, array('getelevationlayers', 'getelevationprofile'))) {
            return $this->error(400, 'REQUEST must be GetElevationLayers or GetElevationProfile');
        }

        // (normalizeParams() drops repository and project)
        $repository = (string) $this->param('repository', '');
        $projectKey = (string) $this->param('project', '');
        if (!$repository || !$projectKey || !lizmap::getRepository($repository)) {
            return $this->error(404, 'Unknown repository or project');
        }

        try {
            $project = lizmap::getProject($repository.'~'.$projectKey);
        } catch (UnknownLizmapProjectException $e) {
            $project = null;
        }
        if (!$project) {
            return $this->error(404, 'Unknown repository or project');
        }

        // Same check as the map and the OGC proxy of Lizmap
        if (!$project->checkAcl()) {
            return $this->error(403, jLocale::get('view~default.service.access.denied'));
        }

        $qgisParams = array(
            'service' => 'WMS',
            'version' => '1.3.0',
            'request' => $request,
        );
        foreach (self::RELAYED_PARAMETERS as $name) {
            if (isset($params[$name]) && $params[$name] !== '') {
                $qgisParams[$name] = $params[$name];
            }
        }

        $profileRequest = new ProfileRequest($project, $qgisParams, lizmap::getServices());
        $result = $profileRequest->process();

        /** @var jResponseBinary $rep */
        $rep = $this->getResponse('binary');
        $rep->setHttpStatus($result->code, Proxy::getHttpStatusMsg($result->code));
        $rep->mimeType = $result->mime;
        $rep->content = is_string($result->data) ? $result->data : '';
        $rep->doDownload = false;
        $rep->outputFileName = 'elevation_profile.json';
        $rep->addHttpHeader('Cache-Control', 'no-store');

        return $rep;
    }

    /**
     * Error in the same format as the QGIS Server plugin.
     *
     * @param int    $code    HTTP status
     * @param string $message Human-readable reason
     *
     * @return jResponseJson
     */
    protected function error($code, $message)
    {
        /** @var jResponseJson $rep */
        $rep = $this->getResponse('json');
        $rep->setHttpStatus($code, Proxy::getHttpStatusMsg($code));
        $rep->data = array('status' => 'fail', 'message' => $message);

        return $rep;
    }
}
