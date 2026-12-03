# -*- coding: utf-8 -*-
"""Sphinx configuration shared by the French (fr/) and English (en/) documentation."""
import os
import re

_here = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(_here, "..", "..", "elevationProfile", "module.xml"), encoding="utf-8") as _f:
    _match = re.search(r"<version[^>]*>([^<]+)</version>", _f.read())

project = "Elevation profile - Lizmap module"
author = "Sébastien Poudroux / Kheper 3D"
copyright = "2026, Sébastien Poudroux / Kheper 3D"
release = _match.group(1) if _match else "1.0.0"
version = release

extensions = []
master_doc = "index"
source_suffix = ".rst"
exclude_patterns = ["_build"]
pygments_style = "sphinx"

html_theme = "sphinx_rtd_theme"
html_logo = os.path.join(_here, "_static", "img", "module_icon.svg")
html_favicon = None
html_show_sourcelink = False
html_copy_source = False
html_static_path = [os.path.join(_here, "_static", "css")]
html_css_files = ["custom.css"]
html_theme_options = {
    "navigation_depth": 3,
    "collapse_navigation": False,
    "style_external_links": True,
}
