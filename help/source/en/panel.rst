The layer panel
===============

The panel opens at the bottom of the map: on the left, the elevation layers and the options;
on the right, the graph (see :doc:`graph`). The :guilabel:`Maximize` button at the bottom of
the Lizmap map shows it on the whole height.

.. figure:: ../_static/img/t_open_en.png
   :alt: When it opens
   :width: 100%

   When it opens: the elevation layers on the left, the graph waits for a line.

The elevation layers
--------------------

* **Elevation layers**: the layers of the project, in the order of the QGIS
  layer tree, with their **groups**. Only the layers you may read are listed, including those
  hidden in the legend of the map.
* **Online sources**: Copernicus GLO-30, if QGIS Server offers it.

.. figure:: ../_static/img/t_copernicus_en.png
   :alt: Copernicus
   :width: 100%

   Copernicus GLO-30 checked besides the project DEMs: its curve (30 m resolution) is added to the graph, with its attribution below.

When the tool opens, the checked layers are those set to :guilabel:`Show by default in
elevation profile plots` in QGIS; Copernicus is checked only if the project has no elevation
layer.

Checking and unchecking
^^^^^^^^^^^^^^^^^^^^^^^

* Checking or unchecking a layer updates the profile of the active line.
* Checking a **group** checks all its layers, unchecking it unchecks them all.
* A **half-checked** group box (a dash instead of the tick) means that only some of its
  layers are checked.

.. figure:: ../_static/img/t_tree_en.png
   :alt: Tabo_DEM unchecked
   :width: 100%

   Tabo_DEM unchecked: the Rasters group is half-checked, and its curve leaves the graph.

Computing
^^^^^^^^^

While the profile is computed, a **spinner** turns next to each layer concerned. The project
layers are shown first; the online sources, slower, are then added to the same graph, at the
same points.

.. figure:: ../_static/img/t_loading_en.png
   :alt: The spinner turns next to Copernicus while its profile is computed
   :width: 100%

   The spinner turns next to Copernicus while its profile is computed.

If no layer is checked, the graph says so:

.. figure:: ../_static/img/t_no_layer_en.png
   :alt: No layer checked
   :width: 100%

   No layer checked: "Check at least one elevation layer."

The style of the curves
-----------------------

Each curve uses the representation of the layer in QGIS (:menuselection:`Properties -->
Elevation`). To change it in the WebGIS, click the **coloured symbol** of the layer, left of
its name: an editor opens under the layer. Click the symbol again to close it; only one editor
is open at a time.

.. figure:: ../_static/img/t_style_qgis_en.png
   :alt: The style editor of a layer, with the style set in QGIS
   :width: 100%

   The style editor of a layer, with the style set in QGIS.

* :guilabel:`Representation`: line,
  fill below or fill above
  (see the diagram below).
* :guilabel:`Line color`: click the colour patch to choose a colour.
* :guilabel:`Fill color` and
  :guilabel:`Fill opacity` (0 to 100 %, by steps of 5 %): shown only
  for a fill.
* :guilabel:`QGIS style`: back to the style set in QGIS. The button is
  enabled only if the style was changed.

.. figure:: ../_static/img/symbology_en.png
   :alt: The three representations
   :width: 100%

   The three representations: line, fill below, fill above.

The changes apply **at once** to the graph and to the symbol of the layer in the list:

.. figure:: ../_static/img/t_style_changed_en.png
   :alt: The line of the DSM turned orange
   :width: 100%

   The line of the DSM turned orange: the graph and the symbol follow. The QGIS style button is enabled.

.. figure:: ../_static/img/t_style_fill_above_en.png
   :alt: The DSM as fill above
   :width: 100%

   The DSM as fill above: the fill fields appear.

The chosen style is **remembered in the browser, for each project**: it is back at the next
visit. It does not change the QGIS project and only concerns your browser.

The panel
---------

* **Collapse**: the arrow left of the :guilabel:`Elevation layers` title
  collapses the panel into a narrow strip, title written vertically; the graph takes the whole
  width. The same arrow opens it again.

.. figure:: ../_static/img/t_collapsed_en.png
   :alt: Layer panel collapsed
   :width: 100%

   Layer panel collapsed.

* **Widen or narrow**: drag the separation between the panel and the graph (it turns blue).
  The panel keeps at least 120 px and at most 70 % of the width. A **double-click** on the
  separation gives it back its default width.

.. figure:: ../_static/img/t_splitter_en.png
   :alt: The panel widened by dragging the separation
   :width: 100%

   The panel widened by dragging the separation.

Both settings are remembered in the browser.

On the map
----------

These options set what is shown on the map; they are remembered in the browser.

* :guilabel:`Show the length of the segments`: the length of each segment is shown in the
  middle of the segment, besides the total length at the end of the line.
* :guilabel:`Show help tooltips`: a help next to the pointer tells what a click, a
  drag or the :kbd:`Backspace` key would do (see :doc:`lines`).

.. figure:: ../_static/img/t_segments_off_en.png
   :alt: Length of the segments off
   :width: 100%

   Length of the segments off: only the total length of each line is shown.

The messages
------------

* "No elevation layer available for the elevation profile.": the project has no elevation layer you may read, and
  Copernicus is not offered. The tool closes.
* "Unable to retrieve the list of elevation layers.": QGIS Server did not answer; see :doc:`faq`.
* "No elevation data under the line. The line will be removed.": see :doc:`lines`.
* "Unable to compute the elevation profile.": QGIS Server could not compute the profile; see
  :doc:`faq`.
