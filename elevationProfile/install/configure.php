<?php

/**
 * Configurator of the elevationProfile module (Lizmap 3.9+).
 *
 * @author    Sébastien Poudroux - Kheper 3D
 * @copyright 2026 Sébastien Poudroux - Kheper 3D
 * @license   MPL-2.0
 */

use Jelix\Installer\Module\API\ConfigurationHelpers;
use Jelix\Installer\Module\Configurator;
use Jelix\Routing\UrlMapping\EntryPointUrlModifier;
use Jelix\Routing\UrlMapping\MapEntry\MapInclude;

class elevationProfileModuleConfigurator extends Configurator
{
    public function getDefaultParameters()
    {
        return array();
    }

    public function declareUrls(EntryPointUrlModifier $registerOnEntryPoint)
    {
        // index.php/elevationprofile/service: relay of the profile requests
        $registerOnEntryPoint->havingName(
            'index',
            array(
                new MapInclude('urls.xml', '/elevationprofile'),
            )
        );
    }

    public function getFilesToCopy()
    {
        return array(
            'www/elevationprofile' => 'www:elevationprofile',
        );
    }

    public function configure(ConfigurationHelpers $helpers)
    {
    }
}
