Le graphique
============

Le graphique occupe la droite du panneau. Il trace le profil de chaque couche cochée le long
de la **ligne active**.

.. figure:: ../_static/img/t_overview_fr.png
   :alt: Le profil de la ligne active, avec le curseur placé par le survol du graphique
   :width: 100%

   Le profil de la ligne active, avec le curseur placé par le survol du graphique. Site archéologique de Tabo (Soudan) : MNT drone et SRTM.

Les axes
--------

* En abscisse, la **distance** depuis le début de la ligne, en mètres. L'axe va du premier
  au dernier point de la ligne.
* En ordonnée, l'**altitude**, en mètres (unité des couches, avec l'échelle et le décalage Z
  de QGIS). L'échelle s'adapte aux courbes affichées, avec une marge au-dessus et au-dessous.
* Une couche sans valeur sur une partie de la ligne y laisse un **vide** : la courbe n'est pas
  reliée par-dessus.
* Les axes sont fixes : le graphique ne se zoome pas et ne se déplace pas. Pour voir un
  détail, tracez une ligne plus courte.

Toutes les couches cochées sont échantillonnées **aux mêmes points** de la ligne : leurs courbes se
superposent exactement et se lisent au même endroit. Le pas est la taille de pixel du MNT le
plus fin.

.. figure:: ../_static/img/sampling_fr.png
   :alt: Échantillonnage 
   :width: 100%

   Échantillonnage : les mêmes points pour toutes les couches.

Le curseur
----------

En survolant le graphique, un curseur suit la souris :

.. figure:: ../_static/img/t_cursor_fr.png
   :alt: Le curseur 
   :width: 100%

   Le curseur : traits pointillés, un point sur chaque courbe, la distance sous l'axe et l'altitude de chaque couche.

* un **trait pointillé vertical** jusqu'à la courbe la plus haute, et un trait horizontal
  sur l'axe des distances ;
* un **point** sur chaque courbe, de la couleur de la couche ;
* la **distance** depuis le début de la ligne, sous l'axe ;
* un **encadré** avec l'altitude de chaque couche cochée à cet endroit (``-`` si la couche
  n'a pas de valeur).

Le curseur et la carte
----------------------

Le graphique et la carte sont liés dans les deux sens :

* **survoler le graphique** affiche sur la carte le point correspondant de la ligne (point
  rouge sur la première illustration) ;
* **survoler la ligne sur la carte** place le curseur du graphique au point le plus proche.

.. figure:: ../_static/img/t_map_hover_fr.png
   :alt: Survol de la ligne sur la carte 
   :width: 100%

   Survol de la ligne sur la carte : le curseur du graphique se place au même endroit.

Les nœuds
---------

Les **nœuds** sont les sommets de la ligne active. Ils apparaissent sur la carte et, sur le
graphique, comme des ronds blancs à leur distance le long de la ligne : on repère ainsi chaque
changement de direction.

Le bouton :guilabel:`Afficher/masquer les noeuds` de la barre du graphique les cache ou les
montre, **sur la carte et sur le graphique à la fois**.

.. figure:: ../_static/img/t_nodes_hidden_fr.png
   :alt: Nœuds masqués 
   :width: 100%

   Nœuds masqués : la ligne et le graphique sans les ronds des sommets.

La barre du graphique
---------------------

La barre apparaît en haut à droite du graphique quand la souris le survole :

.. figure:: ../_static/img/t_modebar_fr.png
   :alt: La barre du graphique 
   :width: 100%

   La barre du graphique : enregistrer en image, afficher ou masquer les nœuds, Plotly.

* l'**appareil photo** enregistre le graphique en image PNG ;
* le bouton :guilabel:`Afficher/masquer les noeuds` (quatre points) ;
* le logo de **Plotly**, la bibliothèque de graphiques de Lizmap (lien vers son site).

Les remplissages
----------------

* Une couche en *remplissage dessous* est remplie jusqu'en bas du graphique ; en
  *remplissage dessus*, jusqu'en haut.
* Si la couleur de remplissage de QGIS est opaque, l'outil la rend transparente pour que les
  courbes restent lisibles : **60 %** d'opacité pour une seule courbe, **35 %** quand
  plusieurs sont superposées. Une opacité choisie dans le style de la couche (voir
  :doc:`panel`) est gardée telle quelle.
* Une couche sans couleur dans QGIS reçoit une couleur de la palette de Plotly.

Les sources en ligne
--------------------

L'**attribution** des sources en ligne cochées (Copernicus) s'affiche sous le graphique,
comme l'exige leur licence.
