Profil altimétrique pour Lizmap
===============================

*English version:* `documentation in English <../en/index.html>`_

Le module **Profil altimétrique** ajoute à Lizmap Web Client l'outil de profil
altimétrique : on trace une ou plusieurs lignes sur la carte, et le profil de chaque couche
d'altitude du projet QGIS s'affiche dans un graphique, en bas de la carte.

.. figure:: ../_static/img/t_overview_fr.png
   :alt: Le profil le long de la ligne active : couches du projet (MNT, MNS) et Copernicus superposés
   :width: 100%

   Le profil le long de la ligne active : le MNT drone du site archéologique de Tabo (Soudan) et le SRTM superposés. Le point survolé sur le graphique est repéré sur la carte.

Le module permet de :

* superposer sur un même graphique le profil de **plusieurs couches d'altitude** (MNT, MNS,
  modèles anciens et récents…), échantillonnées aux **mêmes points** ;
* ajouter le modèle mondial **Copernicus GLO-30** (30 m), lu en ligne, même pour un projet
  sans couche d'altitude ;
* reprendre la **symbologie de QGIS** (ligne, remplissage dessous, remplissage dessus) et
  ses couleurs, puis la modifier dans le WebSIG ;
* **tracer, modifier et supprimer** plusieurs lignes : déplacer un sommet, en insérer, en
  supprimer, choisir la ligne active ;
* lire l'altitude en **survolant** le graphique ou la ligne : le point correspondant
  s'affiche de l'autre côté ;
* respecter les **droits des couches** de Lizmap : chacun ne voit que les couches qu'il a le
  droit de lire.

Le profil est calculé par QGIS Server, avec le plugin
`Elevation Profile Server <https://github.com/Seboon/elevationProfileServer>`_. Le module affiche l'outil
et transmet ses requêtes à QGIS Server.

Par où commencer ?
------------------

* Ce que l'outil apporte : :doc:`why`.
* Installer le module et le plugin : :doc:`installation`.
* Préparer un projet QGIS : :doc:`qgis_project`.
* Tracer un premier profil : :doc:`quickstart`.
* Les couches, le style des courbes et les options : :doc:`panel`.
* Lire le graphique : :doc:`graph`.
* Tracer et modifier les lignes, raccourcis clavier : :doc:`lines`.

.. toctree::
   :caption: Prise en main
   :hidden:

   why
   installation
   qgis_project
   quickstart

.. toctree::
   :caption: Utilisation
   :hidden:

   panel
   graph
   lines

.. toctree::
   :caption: Pour aller plus loin
   :hidden:

   behaviour

.. toctree::
   :caption: Aide
   :hidden:

   faq
   changelog
