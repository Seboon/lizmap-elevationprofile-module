Installation
============

Configuration requise
---------------------

* **Lizmap Web Client 3.9 ou 3.10**.
* **QGIS Server** 3.34 ou plus récent, y compris QGIS 4, avec :

  * le plugin `Elevation Profile Server <https://github.com/Seboon/elevationProfileServer>`_ 1.0.0 ou plus
    récent, qui calcule les profils ;
  * le plugin ``lizmap_server``, comme pour toute installation de Lizmap : il applique les
    droits des couches.

* Les fichiers de dataviz de Lizmap (``assets/js/dataviz/plotly-custom.min.js``, fournis avec
  Lizmap) : le graphique utilise la bibliothèque Plotly de Lizmap.

.. note::

   Ce module n'est pas nécessaire avec le fork
   `Seboon/lizmap-web-client <https://github.com/Seboon/lizmap-web-client>`_, qui contient
   déjà le même outil dans le menu *Mesurer*.

1. Le plugin de QGIS Server
---------------------------

Copiez le dossier ``elevationProfile`` du plugin dans le dossier des plugins de QGIS Server,
ou installez-le avec ``qgis-plugin-manager`` :

.. code-block:: bash

   qgis-plugin-manager install elevationProfile

Redémarrez QGIS Server (ou py-qgis-server). Ses journaux doivent contenir
``Init server version "1.0.0"``.

2. Le module dans Lizmap
------------------------

Installation manuelle
^^^^^^^^^^^^^^^^^^^^^

#. Téléchargez le fichier ZIP de la dernière version du module, et copiez son dossier
   ``elevationProfile`` dans ``lizmap/lizmap-modules/``.
#. Depuis le dossier de Lizmap :

   .. code-block:: bash

      php lizmap/install/configurator.php elevationProfile
      php lizmap/install/installer.php
      ./lizmap/install/clean_vartmp.sh
      sudo ./lizmap/install/set_rights.sh www-data www-data

Avec Composer
^^^^^^^^^^^^^

.. code-block:: bash

   cp -n lizmap/my-packages/composer.json.dist lizmap/my-packages/composer.json
   composer config --working-dir=lizmap/my-packages repositories.elevationprofile vcs https://github.com/Seboon/lizmap-elevationprofile-module
   composer require --working-dir=lizmap/my-packages "seboon/lizmap-elevationprofile-module"

puis les quatre commandes de l'installation manuelle.

Ce que fait l'installation
^^^^^^^^^^^^^^^^^^^^^^^^^^

Le configurateur :

* active le module dans ``lizmap/var/config/localconfig.ini.php`` ;
* déclare l'adresse ``index.php/elevationprofile/service`` dans
  ``lizmap/var/config/localurls.xml`` ;
* copie le JavaScript, la feuille de style et les icônes dans ``lizmap/www/elevationprofile/``.

Rien n'est à modifier dans nginx ou Apache.

Vérifier l'installation
-----------------------

Connecté à Lizmap, ouvrez dans le navigateur, avec votre répertoire et votre projet :

.. code-block:: text

   https://votre-serveur/lizmap/index.php/elevationprofile/service?repository=monrepo&project=monprojet&REQUEST=GetElevationLayers

La réponse est la liste des couches d'altitude du projet, au format JSON. Ouvrez ensuite la
carte : le bouton :guilabel:`Profil d'élévation` apparaît dans le menu de gauche.

Mettre à jour
-------------

Remplacez le dossier ``lizmap/lizmap-modules/elevationProfile`` par celui de la nouvelle
version (ou ``composer update --working-dir=lizmap/my-packages``), puis relancez les quatre
commandes de l'installation.

Désinstaller
------------

Supprimez ``lizmap/lizmap-modules/elevationProfile`` et ``lizmap/www/elevationprofile``,
retirez la ligne ``elevationProfile`` de ``localconfig.ini.php`` et de ``localurls.xml``,
puis lancez ``./lizmap/install/clean_vartmp.sh``.

Langue
------

L'outil suit la langue de Lizmap. Ses textes sont traduits dans les langues de Lizmap ;
pour une langue sans traduction, ils s'affichent en anglais.
