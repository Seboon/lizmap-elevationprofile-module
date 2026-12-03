Elevation profile for Lizmap
============================

*Version française :* `documentation en français <../fr/index.html>`_

The **Elevation profile** module adds the elevation profile tool to Lizmap Web Client: draw
one or several lines on the map, and the profile of each elevation layer of the QGIS project
is shown in a graph, at the bottom of the map.

.. figure:: ../_static/img/t_overview_en.png
   :alt: The profile along the active line: project layers (DTM, DSM) and Copernicus superposed
   :width: 100%

   The profile along the active line: the drone DTM of the Tabo archaeological site (Sudan) and the SRTM superposed. The point hovered on the graph is shown on the map.

The module lets you:

* superpose on one graph the profile of **several elevation layers** (DTM, DSM, old and
  recent models…), sampled at the **same points**;
* add the worldwide **Copernicus GLO-30** model (30 m), read online, even for a project
  without any elevation layer;
* use the **QGIS symbology** (line, fill below, fill above) and its colours, then change it
  in the WebGIS;
* **draw, edit and delete** several lines: move a vertex, insert one, delete one, choose the
  active line;
* read the elevation by **hovering** the graph or the line: the matching point is shown on
  the other side;
* follow the **layer rights** of Lizmap: everyone only sees the layers they may read.

The profile is computed by QGIS Server, with the
`Elevation Profile Server <https://github.com/Seboon/elevationProfileServer>`_ plugin. The module shows
the tool and relays its requests to QGIS Server.

Where to start?
---------------

* What the tool brings: :doc:`why`.
* Install the module and the plugin: :doc:`installation`.
* Prepare a QGIS project: :doc:`qgis_project`.
* Draw a first profile: :doc:`quickstart`.
* The layers, the style of the curves and the options: :doc:`panel`.
* Reading the graph: :doc:`graph`.
* Drawing and editing the lines, keyboard shortcuts: :doc:`lines`.

.. toctree::
   :caption: Getting started
   :hidden:

   why
   installation
   qgis_project
   quickstart

.. toctree::
   :caption: Usage
   :hidden:

   panel
   graph
   lines

.. toctree::
   :caption: Going further
   :hidden:

   behaviour

.. toctree::
   :caption: Help
   :hidden:

   faq
   changelog
