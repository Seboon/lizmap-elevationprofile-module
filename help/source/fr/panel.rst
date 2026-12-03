Le panneau des couches
======================

Le panneau s'ouvre en bas de la carte : à gauche, les couches d'altitude et les options ; à
droite, le graphique (voir :doc:`graph`). Le bouton :guilabel:`Agrandir` du bas de la carte
de Lizmap l'affiche sur toute la hauteur.

.. figure:: ../_static/img/t_open_fr.png
   :alt: À l'ouverture 
   :width: 100%

   À l'ouverture : les couches d'altitude à gauche, le graphique attend une ligne.

Les couches d'altitude
----------------------

* **Couches d'élévation** : les couches du projet, dans l'ordre de l'arbre des couches de
  QGIS, avec leurs **groupes**. Seules les couches que vous avez le droit de lire sont
  listées, y compris celles masquées dans la légende de la carte.
* **Sources en ligne** : Copernicus GLO-30, si QGIS Server le propose.

.. figure:: ../_static/img/t_copernicus_fr.png
   :alt: Copernicus
   :width: 100%

   Copernicus GLO-30 coché en plus des MNT du projet : sa courbe (résolution 30 m) s'ajoute au graphique, avec son attribution en dessous.

À l'ouverture, les couches cochées sont celles réglées sur :guilabel:`Afficher par défaut
dans les graphiques de profil` dans QGIS ; Copernicus est coché seulement si le projet n'a
pas de couche d'altitude.

Cocher et décocher
^^^^^^^^^^^^^^^^^^

* Cocher ou décocher une couche met à jour le profil de la ligne active.
* Cocher un **groupe** coche toutes ses couches, le décocher les décoche toutes.
* Une case de groupe **à moitié cochée** (trait au lieu de la coche) indique qu'une partie
  seulement de ses couches est cochée.

.. figure:: ../_static/img/t_tree_fr.png
   :alt: Tabo_DEM décoché 
   :width: 100%

   Tabo_DEM décoché : le groupe Rasters est à moitié coché, et sa courbe disparaît du graphique.

Le calcul
^^^^^^^^^

Pendant le calcul, un **indicateur** tourne à côté de chaque couche concernée. Les couches du
projet s'affichent d'abord ; les sources en ligne, plus lentes, s'ajoutent ensuite au même
graphique, aux mêmes points.

.. figure:: ../_static/img/t_loading_fr.png
   :alt: L'indicateur tourne à côté de Copernicus pendant le calcul de son profil
   :width: 100%

   L'indicateur tourne à côté de Copernicus pendant le calcul de son profil.

Si aucune couche n'est cochée, le graphique l'indique :

.. figure:: ../_static/img/t_no_layer_fr.png
   :alt: Aucune couche cochée 
   :width: 100%

   Aucune couche cochée : « Cochez au moins une couche d'élévation. »

Le style des courbes
--------------------

Chaque courbe reprend la représentation de la couche dans QGIS (:menuselection:`Propriétés
--> Élévation`). Pour la modifier dans le WebSIG, cliquez sur le **symbole coloré** de la
couche, à gauche de son nom : un éditeur s'ouvre sous la couche. Cliquez de nouveau sur le
symbole pour le fermer ; un seul éditeur est ouvert à la fois.

.. figure:: ../_static/img/t_style_qgis_fr.png
   :alt: L'éditeur de style d'une couche, avec le style défini dans QGIS
   :width: 100%

   L'éditeur de style d'une couche, avec le style défini dans QGIS.

* :guilabel:`Représentation` : ligne,
  remplissage dessous ou remplissage dessus
  (voir le schéma ci-dessous).
* :guilabel:`Couleur de la ligne` : cliquez sur la pastille pour choisir une
  couleur.
* :guilabel:`Couleur du remplissage` et
  :guilabel:`Opacité du remplissage` (de 0 à 100 %, par pas de 5 %) : affichés
  seulement pour un remplissage.
* :guilabel:`Style QGIS` : revient au style défini dans QGIS. Le
  bouton n'est actif que si le style a été modifié.

.. figure:: ../_static/img/symbology_fr.png
   :alt: Les trois représentations 
   :width: 100%

   Les trois représentations : ligne, remplissage dessous, remplissage dessus.

Les changements s'appliquent **aussitôt** au graphique et au symbole de la couche dans la
liste :

.. figure:: ../_static/img/t_style_changed_fr.png
   :alt: La ligne du MNS passée en orange 
   :width: 100%

   La ligne du MNS passée en orange : le graphique et le symbole suivent. Le bouton Style QGIS est actif.

.. figure:: ../_static/img/t_style_fill_above_fr.png
   :alt: Le MNS en remplissage dessus 
   :width: 100%

   Le MNS en remplissage dessus : les champs de remplissage apparaissent.

Le style choisi est **mémorisé dans le navigateur, pour chaque projet** : on le retrouve à
la prochaine visite. Il ne modifie pas le projet QGIS et ne concerne que votre navigateur.

Le panneau
----------

* **Replier** : la flèche à gauche du titre :guilabel:`Couches d'élévation` replie
  le panneau en une bande étroite, titre à la verticale ; le graphique prend toute la
  largeur. La même flèche le rouvre.

.. figure:: ../_static/img/t_collapsed_fr.png
   :alt: Panneau des couches replié
   :width: 100%

   Panneau des couches replié.

* **Élargir ou rétrécir** : faites glisser la séparation entre le panneau et le graphique
  (elle devient bleue). Le panneau garde au moins 120 px et au plus 70 % de la largeur. Un
  **double-clic** sur la séparation lui rend sa largeur par défaut.

.. figure:: ../_static/img/t_splitter_fr.png
   :alt: Le panneau élargi en faisant glisser la séparation
   :width: 100%

   Le panneau élargi en faisant glisser la séparation.

Ces deux réglages sont mémorisés dans le navigateur.

Sur la carte
------------

Ces options règlent l'affichage sur la carte ; elles sont mémorisées dans le navigateur.

* :guilabel:`Afficher la longueur des segments` : la longueur de chaque segment s'affiche au milieu
  du segment, en plus de la longueur totale au bout de la ligne.
* :guilabel:`Afficher les infobulles d'aides` : une aide à côté du pointeur indique ce que ferait un
  clic, un glissement ou la touche :kbd:`Retour arrière` (voir :doc:`lines`).

.. figure:: ../_static/img/t_segments_off_fr.png
   :alt: Longueur des segments désactivée 
   :width: 100%

   Longueur des segments désactivée : seule la longueur totale de chaque ligne reste affichée.

Les messages
------------

* « Aucune couche d'élévation disponible pour le profil d'élévation. » : le projet n'a pas de couche d'altitude que vous
  pouvez lire, et Copernicus n'est pas proposé. L'outil se ferme.
* « Impossible de récupérer la liste des couches d'élévation. » : QGIS Server n'a pas répondu ; voir :doc:`faq`.
* « Aucune donnée d'altitude sous le tracé. Le tracé va être supprimé. » : voir :doc:`lines`.
* « Impossible de calculer le profil d'élévation. » : QGIS Server n'a pas pu calculer le profil ; voir
  :doc:`faq`.
