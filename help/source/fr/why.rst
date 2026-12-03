Pourquoi cet outil ?
====================

Le profil altimétrique est un besoin courant dans un WebSIG : vérifier une pente, préparer
un tracé, lire le relief d'une coupe archéologique ou d'une étude de terrain. Cet outil a
été conçu pour qu'il soit **simple à mettre en place** et **aussi complet que dans QGIS
Desktop**.

Aucune base de données à préparer
---------------------------------

* Les MNT sont **lus directement dans le projet QGIS** par QGIS Server, dans leur format
  d'origine : GeoTIFF, COG, VRT, ou tout raster lisible par GDAL (et des rasters PostGIS
  s'ils sont déjà dans le projet).
* **Pas d'import** dans PostGIS avec ``raster2pgsql``, pas de tables raster à découper ni à
  indexer, pas de fonctions SQL, pas de connexion à une base à configurer dans le module.
* Ajouter un MNT, c'est l'ajouter au projet QGIS et le déclarer comme surface d'élévation :
  il apparaît aussitôt dans l'outil.

Les réglages de QGIS Desktop
----------------------------

* L'outil reprend les **propriétés d'élévation** de chaque couche (bande, échelle et
  décalage Z) et la **représentation du profil** définie dans QGIS (ligne, remplissage
  dessous ou dessus, couleurs). On les règle une seule fois, dans QGIS.
* Les couches gardent leur ordre et leurs **groupes** de l'arbre des couches.

Plusieurs modèles sur un même graphique
---------------------------------------

* Toutes les couches cochées sont superposées, **échantillonnées aux mêmes points** : on
  compare d'un coup d'œil un MNT et un MNS, un levé récent et un ancien.
* Le pas suit la **résolution du MNT le plus fin**, au lieu d'un nombre de points fixe.
* Le modèle mondial **Copernicus GLO-30** est proposé en plus, sans compte ni clé d'API,
  même pour un projet sans MNT.

Des lignes de travail, pas seulement deux points
------------------------------------------------

* Des lignes d'**autant de sommets que nécessaire**, **plusieurs lignes** à la fois, et leur
  **modification** directement sur la carte (déplacer, insérer, supprimer un sommet).
* Le graphique et la carte sont **synchronisés** dans les deux sens.
* Les **longueurs** et les distances sont exactes : planes dans une projection métrique,
  ellipsoïdales sinon.

Sécurisé et moderne
-------------------

* Les **droits des couches** de Lizmap s'appliquent : chacun ne voit que les MNT qu'il peut
  lire, et les couches exclues de la publication WMS ne sont jamais exposées. Le WebSIG
  n'ouvre aucune connexion directe à une base de données pour le profil.
* L'outil s'appuie sur l'**OpenLayers** récent de Lizmap et sur des composants web
  modernes : raccourcis clavier, aides au pointeur, style modifiable, panneau
  redimensionnable.
* Côté serveur, le plugin fonctionne avec **QGIS Server 3.34 à 4.x** (Qt5 et Qt6).
