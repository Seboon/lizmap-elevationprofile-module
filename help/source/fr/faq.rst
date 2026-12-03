Questions fréquentes
====================

Le bouton n'apparaît pas dans le menu
-------------------------------------

* Le module est-il installé ? ``lizmap/var/config/localconfig.ini.php`` doit contenir
  ``elevationProfile.enabled=on`` dans la section ``[modules]``.
* Videz le cache : ``./lizmap/install/clean_vartmp.sh``, puis rechargez la page.
* Le dossier ``lizmap/www/elevationprofile/`` doit exister ; sinon relancez
  ``php lizmap/install/configurator.php elevationProfile``.

Erreur 500 : « include file … does not exist »
----------------------------------------------

La déclaration de l'adresse du module est incorrecte dans
``lizmap/var/config/localurls.xml``. La ligne doit être :

.. code-block:: xml

   <url include="urls.xml" module="elevationProfile" pathinfo="/elevationprofile"/>

Corrigez-la, puis lancez ``./lizmap/install/clean_vartmp.sh``. (Les versions de test du
module avant la 1.0.0 écrivaient une ligne fausse.)

« Aucune couche d'élévation disponible »
----------------------------------------

* Le projet n'a pas de couche déclarée comme surface d'élévation (voir
  :doc:`qgis_project`), ou l'utilisateur n'a le droit de lire aucune d'elles.
* La couche est peut-être exclue de la publication WMS du projet.
* Le plugin de QGIS Server n'est pas installé, ou QGIS Server n'a pas été redémarré.

Testez l'adresse ``index.php/elevationprofile/service?repository=…&project=…&REQUEST=GetElevationLayers``
(voir :doc:`installation`).

« Impossible de calculer le profil »
------------------------------------

Regardez les journaux de QGIS Server (lignes ``Elevation Profile Server``) et
``lizmap/var/log/errors.log``. Pour Copernicus, QGIS Server doit pouvoir accéder à Internet
(``GDAL_HTTP_PROXY`` derrière un proxy).

Le graphique ne s'affiche pas
-----------------------------

Le graphique utilise Plotly, fourni avec la dataviz de Lizmap
(``assets/js/dataviz/plotly-custom.min.js``). Vérifiez dans la console du navigateur que ce
fichier se charge.

Les altitudes de Copernicus diffèrent de mon MNT
------------------------------------------------

C'est normal : Copernicus est un modèle de surface (bâtiments, végétation), à 30 m, et ses
altitudes se réfèrent au géoïde EGM2008. Voir :doc:`qgis_project`.

J'utilise le fork Seboon/lizmap-web-client
------------------------------------------

N'installez pas le module : le fork a déjà l'outil, dans le menu *Mesurer*.
