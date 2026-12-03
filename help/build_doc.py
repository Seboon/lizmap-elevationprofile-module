#!/usr/bin/env python3
# Elevation profile - Lizmap module - Copyright (C) 2026 Sébastien Poudroux / Kheper 3D - MPL-2.0
"""
Builds the documentation (French and English, Sphinx), published on GitHub Pages:

    python help/build_doc.py           # -> help/build/html/
    python help/build_doc.py <folder>  # -> any folder

Needs Sphinx: pip install -r help/requirements.txt
"""
import glob
import os
import shutil
import subprocess
import sys

HELP = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HELP)
DEFAULT = os.path.join(HELP, "build", "html")


def main():
    target = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT
    doctrees = os.path.join(HELP, "build", "doctrees")
    shutil.rmtree(target, ignore_errors=True)
    for lang in ("fr", "en"):
        # warnings are errors
        subprocess.run([sys.executable, "-m", "sphinx", "-b", "html", "-W", "--keep-going", "-q",
                        "-d", os.path.join(doctrees, lang),
                        os.path.join(HELP, "source", lang), os.path.join(target, lang)], check=True)
        out = os.path.join(target, lang)
        # the theme ships its fonts several times and in 5 formats: keep the woff2 files it uses
        shutil.rmtree(os.path.join(out, "_static", "fonts"), ignore_errors=True)
        for font in glob.glob(os.path.join(out, "_static", "css", "fonts", "*")):
            if not font.endswith(".woff2"):
                os.remove(font)
        for name in (".buildinfo", "objects.inv"):
            if os.path.exists(os.path.join(out, name)):
                os.remove(os.path.join(out, name))
        shutil.rmtree(os.path.join(out, "_sources"), ignore_errors=True)
    shutil.copy(os.path.join(HELP, "source", "landing", "index.html"), os.path.join(target, "index.html"))
    shutil.rmtree(os.path.join(HELP, "build", "doctrees"), ignore_errors=True)
    shutil.rmtree(os.path.join(HELP, "source", "__pycache__"), ignore_errors=True)
    size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(target) for f in fs) / 1e6
    print("Documentation built in %s (%.1f MB)" % (os.path.relpath(target, ROOT), size))
    return 0


if __name__ == "__main__":
    sys.exit(main())
