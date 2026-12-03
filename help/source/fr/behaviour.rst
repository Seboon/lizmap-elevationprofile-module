Fonctionnement
==============

Qui fait quoi
-------------

.. figure:: ../_static/img/architecture_lizmap_fr.png
   :alt: Le trajet des requêtes : le navigateur n'interroge jamais QGIS Server directement
   :width: 100%

   Le trajet des requêtes : le navigateur n'interroge jamais QGIS Server directement.

.. code-block:: text

   navigateur ──> Lizmap : index.php/elevationprofile/service   (ce module)
                    │  vérifie l'accès au projet, comme la carte
                    │  ajoute l'identité de l'utilisateur (X-Lizmap-User…)
                    v
                 QGIS Server ── plugin Elevation Profile Server ──> JSON
                    │  droits des couches (lizmap_server)
                    │  couches exclues du WMS écartées

* **Le navigateur** affiche l'outil : tracé des lignes, liste des couches, graphique.
* **Le module** transmet les deux requêtes de l'outil (``GetElevationLayers`` et
  ``GetElevationProfile``) à QGIS Server, avec les classes de requête de Lizmap : même
  adresse de QGIS Server, même projet, mêmes en-têtes d'utilisateur que la carte. Il ne
  transmet que les paramètres de l'outil (``LAYERS``, ``LAYER``, ``GEOMETRY``, ``CRS``,
  ``SAMPLES``).
* **Le plugin de QGIS Server** liste les couches d'altitude que l'utilisateur peut lire et
  calcule les profils (voir sa documentation pour le détail des requêtes).

Pourquoi un module ?
--------------------

Le navigateur ne peut pas interroger QGIS Server directement : avec Lizmap, QGIS Server doit
rester privé, et seul Lizmap sait qui est l'utilisateur. Or le proxy de Lizmap ne relaie que
les requêtes WMS, WFS et WMTS qu'il connaît. Le module ajoute donc son propre relais, avec
les mêmes contrôles.

Le même outil que le fork
-------------------------

Le code de l'outil (module de carte et composant d'affichage) est celui du fork
`Seboon/lizmap-web-client <https://github.com/Seboon/lizmap-web-client>`_, **repris tel
quel**. Seule change la façon de l'afficher : dans le bottom dock de Lizmap, au lieu d'une
fenêtre ancrable du menu *Mesurer*. Le module utilise l'OpenLayers et le Plotly de Lizmap :
rien n'est chargé en double.

Calcul du profil
----------------

* Les couches du projet sont demandées en premier (rapide), puis les sources en ligne
  (plus lentes), **aux mêmes points** : les courbes se superposent exactement.

* Le pas d'échantillonnage est la taille de pixel de la couche la plus fine, dans la limite
  fixée par QGIS Server (2000 points par défaut).
* Les distances sont mesurées le long de la ligne : planes dans une projection métrique,
  sur l'ellipsoïde en coordonnées géographiques et en Pseudo-Mercator.

.. figure:: ../_static/img/two_steps_fr.png
   :alt: Les couches du projet s'affichent d'abord ; Copernicus suit, calculé aux mêmes points
   :width: 100%

   Les couches du projet s'affichent d'abord ; Copernicus suit, calculé aux mêmes points.
