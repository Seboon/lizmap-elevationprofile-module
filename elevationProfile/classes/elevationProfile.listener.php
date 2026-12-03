<?php

/**
 * Adds the elevation profile to the Lizmap map: a button of the map menu
 * opening the bottom dock, the JavaScript and the style sheet of the tool.
 *
 * @author    Sébastien Poudroux - Kheper 3D
 * @copyright 2026 Sébastien Poudroux - Kheper 3D
 * @license   MPL-2.0
 */
class elevationProfileListener extends jEventListener
{
    public function onmapBottomDockable($event)
    {
        $dictionary = $this->dictionary();
        $dock = new lizmapMapDockItem(
            'elevationprofile',
            $dictionary['measures.profile.title'] ?? 'Elevation profile',
            '<div id="elevationprofile-container"></div>',
            20
        );
        $event->add($dock);
    }

    public function ongetMapAdditions($event)
    {
        $basePath = jApp::urlBasePath();

        $event->add(array(
            'js' => array($basePath.'elevationprofile/js/elevationProfile.js'),
            'css' => array($basePath.'elevationprofile/css/elevationProfile.css'),
            'jsvars' => array(
                'lizElevationProfile' => array(
                    'url' => jUrl::get('elevationProfile~service:index'),
                    'dictionary' => $this->dictionary(),
                ),
            ),
        ));
    }

    /**
     * Texts of the tool in the language of Lizmap (English when the language
     * has no translation): locales/<lang>/dictionary.UTF-8.properties. The
     * keys are those of the Lizmap fork (measures.profile.*,
     * measures.measure.*), added to lizDict by the JavaScript.
     *
     * @return array<string, string>
     */
    protected function dictionary()
    {
        $locale = jApp::config()->locale;
        $texts = $this->readProperties('en_US');
        if ($locale !== 'en_US') {
            $texts = array_merge($texts, $this->readProperties($locale));
        }

        return $texts;
    }

    /**
     * @param string $locale e.g. fr_FR
     *
     * @return array<string, string>
     */
    protected function readProperties($locale)
    {
        if (!preg_match('/^[a-z]{2}_[A-Z]{2}$/', $locale)) {
            return array();
        }
        $file = __DIR__.'/../locales/'.$locale.'/dictionary.UTF-8.properties';
        if (!is_file($file)) {
            return array();
        }

        $texts = array();
        foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
            if ($line[0] === '#' || strpos($line, '=') === false) {
                continue;
            }
            list($key, $value) = explode('=', $line, 2);
            $texts[trim($key)] = trim($value);
        }

        return $texts;
    }
}
