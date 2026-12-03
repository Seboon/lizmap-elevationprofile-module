Tracer et modifier les lignes
=============================

Tracer une ligne
----------------

#. Cliquez sur la carte pour poser le premier point, puis **un clic par sommet**.
#. **Double-cliquez** pour terminer la ligne. Le profil se calcule aussitôt.

Pendant le tracé, la longueur parcourue s'affiche au bout de la ligne et l'aide rappelle
comment continuer :

.. figure:: ../_static/img/t_drawing_fr.png
   :alt: Une ligne en cours de tracé 
   :width: 100%

   Une ligne en cours de tracé : longueur en direct et aide à côté du pointeur.

* :kbd:`Retour arrière` (ou :kbd:`Suppr`) retire le dernier point posé ;
* :kbd:`Échap` annule la ligne en cours.

Une nouvelle ligne ne peut pas commencer **sur** une ligne ou un sommet existant : à cet
endroit, un clic sert à sélectionner ou à modifier (le petit carré du pointeur disparaît).

Plusieurs lignes, la ligne active
---------------------------------

Plusieurs lignes peuvent rester sur la carte. Le profil affiché est celui de la **ligne
active** : la dernière tracée, modifiée ou sélectionnée. Ses sommets sont marqués par des
ronds blancs.

Survolée, une **ligne inactive** est mise en évidence ; **cliquez dessus** pour la rendre
active : son profil remplace le précédent.

.. figure:: ../_static/img/t_inactive_hover_fr.png
   :alt: Une ligne inactive survolée 
   :width: 100%

   Une ligne inactive survolée : surlignée, avec l'aide « Cliquez pour sélectionner ».

Modifier la ligne active
------------------------

Insérer un sommet
^^^^^^^^^^^^^^^^^

Survolez un segment de la ligne active : un rond indique où le sommet sera ajouté.
**Cliquez** pour l'insérer.

.. figure:: ../_static/img/t_insert_fr.png
   :alt: Survol d'un segment 
   :width: 100%

   Survol d'un segment : un clic ajoute un sommet à cet endroit.

Déplacer ou supprimer un sommet
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Survolez un sommet : il est mis en évidence.

* **Faites-le glisser** pour le déplacer : la ligne et ses longueurs suivent en direct, et le
  profil est recalculé au relâchement.
* Appuyez sur :kbd:`Retour arrière` (ou :kbd:`Suppr`) pour le **supprimer**. Une ligne garde
  au moins deux sommets : sur une ligne de deux sommets, on peut seulement les déplacer.

.. figure:: ../_static/img/t_vertex_fr.png
   :alt: Survol d'un sommet 
   :width: 100%

   Survol d'un sommet : le glisser pour le déplacer, Retour arrière pour le supprimer.

.. figure:: ../_static/img/t_drag_fr.png
   :alt: Un sommet en cours de déplacement 
   :width: 100%

   Un sommet en cours de déplacement : les longueurs des segments suivent.

Supprimer une ligne
-------------------

Survolez la ligne (active ou non, en dehors d'un sommet) et appuyez sur
:kbd:`Retour arrière` ou :kbd:`Suppr`. Si c'est la ligne active, son profil disparaît.
Toutes les lignes sont retirées à la fermeture de l'outil.

Ligne sans données
------------------

Si aucune couche cochée n'a de valeur sous la ligne (hors de l'emprise des MNT, en mer pour
Copernicus), un message l'indique et la ligne est **supprimée au bout de deux secondes**, ou
aussitôt si vous fermez le message ou commencez une autre ligne.

.. figure:: ../_static/img/t_no_data_fr.png
   :alt: Une ligne tracée hors du MNT 
   :width: 100%

   Une ligne tracée hors du MNT drone, seule couche cochée : « Aucune donnée d'altitude sous le tracé. Le tracé va être supprimé. »

L'aide au pointeur
------------------

Si l'option :guilabel:`Afficher les infobulles d'aides` est cochée (voir :doc:`panel`), une aide
à côté du pointeur indique ce que ferait un clic, un glissement ou :kbd:`Retour arrière` :

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Où est le pointeur
     - Aide affichée
   * - pointeur sur la carte, hors des lignes
     - « Cliquez pour commencer la ligne du profil »
   * - pendant le tracé
     - « Cliquez pour continuer, double-clic pour terminer »
   * - sur la ligne active
     - « Cliquez pour ajouter un sommet · Retour arrière : supprimer »
   * - sur un sommet de la ligne active
     - « Glissez pour déplacer · Retour arrière : supprimer le sommet »
   * - sur un sommet d'une ligne qui n'en a que deux
     - « Glissez pour déplacer le sommet »
   * - sur une ligne inactive
     - « Cliquez pour sélectionner · Retour arrière : supprimer »
   * - sur la ligne active, quand l'insertion d'un sommet n'est pas proposée
     - « Retour arrière : supprimer »

Le clavier
----------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Touche
     - Effet
   * - :kbd:`Échap`
     - annule la ligne en cours de tracé
   * - :kbd:`Retour arrière` ou :kbd:`Suppr`
     - pendant le tracé : retire le dernier point ; sur un sommet : le supprime (s'il en
       reste au moins deux) ; sur une ligne : la supprime

Les touches sont ignorées quand le curseur est dans un champ de saisie.

Longueurs
---------

La longueur de la ligne (et, si l'option est cochée, de chaque segment) est mesurée comme les
distances du graphique : dans la projection de la carte si elle est métrique (comme l'outil
de profil de QGIS Desktop), sur l'ellipsoïde WGS84 sinon (par exemple en Pseudo-Mercator,
EPSG:3857). La longueur totale est donc celle du graphique.

Les fiches des objets
---------------------

Pendant que l'outil est ouvert, un clic sur la carte n'ouvre pas les fiches des objets
(popups) : il sert à tracer. Les popups reviennent à la fermeture de l'outil.
