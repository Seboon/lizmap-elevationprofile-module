Préparer le projet QGIS
=======================

Déclarer les couches d'altitude
-------------------------------

Le module utilise les couches **raster** déclarées comme surfaces d'élévation dans QGIS
Desktop, avec les mêmes réglages que l'outil de profil de QGIS :

#. Ouvrez les propriétés de la couche (MNT, MNS…), onglet :guilabel:`Élévation`.
#. Choisissez le mode :guilabel:`Représente une surface d'élévation` (avant QGIS 3.38 :
   cochez :guilabel:`Représente une surface d'élévation`).
#. Réglez si besoin :

   * la **bande** qui contient l'altitude ;
   * l'**échelle Z** et le **décalage Z** (par exemple un MNT stocké en centimètres : échelle
     0,01) ;
   * la **représentation du profil** (ligne, remplissage dessous, remplissage dessus) et ses
     **couleurs** : le graphique du WebSIG les reprend ;
   * :guilabel:`Afficher par défaut dans les graphiques de profil` : la couche est alors
     cochée à l'ouverture de l'outil.

#. Enregistrez le projet et publiez-le dans Lizmap comme d'habitude.

L'ordre des couches et leurs groupes dans le panneau suivent l'arbre des couches du projet,
y compris pour les couches masquées dans la légende du WebSIG.

Droits et publication
---------------------

* Une couche que l'utilisateur n'a pas le droit de lire (droits de Lizmap) n'apparaît pas.
* Une couche exclue de la publication WMS du projet (:menuselection:`Propriétés du projet
  --> Serveur QGIS --> WMS --> Exclure des couches`), directement ou par son groupe,
  n'apparaît jamais.

Copernicus GLO-30
-----------------

En plus des couches du projet, l'outil propose toujours **Copernicus GLO-30**, un modèle
mondial à 30 m lu en ligne. Il est coché à l'ouverture seulement si le projet n'a pas de
couche d'altitude. L'administrateur de QGIS Server peut le désactiver
(``ELEVATIONPROFILE_COPERNICUS=0``, voir la documentation du plugin).

À savoir : c'est un **modèle de surface** (bâtiments et végétation compris), et ses
altitudes se réfèrent au géoïde EGM2008, pas à un système national (en France, NGF-IGN69) :
attendez-vous à quelques décimètres d'écart avec un MNT local.
