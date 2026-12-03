"""Explanatory diagrams of the documentation (French and English).

usage: python3 diagrams.py <output dir>
"""
import math
import os
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch  # noqa: E402

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10})

BLUE, GREY, GREEN, ORANGE, RED = "#2b6cb0", "#4a5568", "#2f855a", "#c05621", "#c53030"
TXT = {
    "fr": {
        "browser": "Navigateur", "browser2": "outil de profil\n(tracé, couches, graphique)",
        "lizmap": "Lizmap Web Client", "lizmap2": "module elevationProfile\nou proxy du fork",
        "lizmap3": "• accès au projet\n• identité de l'utilisateur\n  (X-Lizmap-User…)",
        "qgis": "QGIS Server", "plugin": "plugin Elevation Profile Server",
        "plugin2": "• filtre : SERVICE=WMS → PROFILE\n• couches exclues du WMS écartées\n• droits : lizmap_server\n• échantillonnage, JSON",
        "data": "Données", "data2": "MNT du projet\nCopernicus GLO-30 (en ligne)",
        "req": "GetElevationLayers\nGetElevationProfile", "json": "JSON",
        "private": "réseau privé",
        "app": "Autre application", "app2": "OpenLayers, Leaflet,\nscript…",
        "direct": "SERVICE=PROFILE\n(GET ou POST)",
        "map": "Vue en plan", "profile": "Profil", "dist": "Distance (m)", "alt": "Altitude (m)",
        "pts": "points échantillonnés (identiques pour toutes les couches)",
        "vertex": "sommet",
        "line": "Ligne", "below": "Remplissage dessous", "above": "Remplissage dessus",
        "mnt": "MNT LiDAR 1 m", "mns": "MNS LiDAR 50 cm", "cop": "Copernicus GLO-30",
        "step1": "1. couches du projet\n(rapide)", "step2": "2. Copernicus avec SAMPLES = n\n(aux mêmes points)",
    },
    "en": {
        "browser": "Browser", "browser2": "profile tool\n(lines, layers, graph)",
        "lizmap": "Lizmap Web Client", "lizmap2": "elevationProfile module\nor proxy of the fork",
        "lizmap3": "• access to the project\n• user identity\n  (X-Lizmap-User…)",
        "qgis": "QGIS Server", "plugin": "Elevation Profile Server plugin",
        "plugin2": "• filter: SERVICE=WMS → PROFILE\n• layers excluded from WMS left out\n• rights: lizmap_server\n• sampling, JSON",
        "data": "Data", "data2": "DEMs of the project\nCopernicus GLO-30 (online)",
        "req": "GetElevationLayers\nGetElevationProfile", "json": "JSON",
        "private": "private network",
        "app": "Other application", "app2": "OpenLayers, Leaflet,\nscript…",
        "direct": "SERVICE=PROFILE\n(GET or POST)",
        "map": "Plan view", "profile": "Profile", "dist": "Distance (m)", "alt": "Elevation (m)",
        "pts": "sampled points (the same for every layer)",
        "vertex": "vertex",
        "line": "Line", "below": "Fill below", "above": "Fill above",
        "mnt": "LiDAR DTM 1 m", "mns": "LiDAR DSM 50 cm", "cop": "Copernicus GLO-30",
        "step1": "1. project layers\n(fast)", "step2": "2. Copernicus with SAMPLES = n\n(at the same points)",
    },
}


def box(ax, x, y, w, h, title, body, color):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.02,rounding_size=0.08",
                                fc=color + "14", ec=color, lw=1.6))
    ax.text(x + w / 2, y + h - 0.17, title, ha="center", va="top", fontsize=11.5, fontweight="bold", color=color)
    ax.text(x + w / 2, y + h - 0.55, body, ha="center", va="top", fontsize=9.2, color="#222", linespacing=1.35)


def arrow(ax, x1, y1, x2, y2, label="", color=GREY, dy=0.13, style="-|>"):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle=style, mutation_scale=14, lw=1.5, color=color))
    if label:
        ax.text((x1 + x2) / 2, (y1 + y2) / 2 + dy, label, ha="center", va="bottom", fontsize=8.5, color=color)


def architecture(lang, with_app):
    t = TXT[lang]
    height = 4.3 if with_app else 3.0
    fig, ax = plt.subplots(figsize=(11.5, height), dpi=150)
    ax.set_xlim(0, 11.5)
    ax.set_ylim(0, height)
    ax.axis("off")
    b = 1.25 if with_app else 0.0
    box(ax, 0.05, b + 0.35, 2.0, 2.25, t["browser"], t["browser2"], BLUE)
    box(ax, 3.35, b + 0.35, 2.45, 2.25, t["lizmap"], t["lizmap2"] + "\n\n" + t["lizmap3"], GREEN)
    box(ax, 6.75, b + 0.35, 2.95, 2.25, t["qgis"], t["plugin"] + "\n\n" + t["plugin2"], ORANGE)
    box(ax, 10.05, b + 0.75, 1.4, 1.45, t["data"], t["data2"].replace(" (", "\n("), GREY)
    arrow(ax, 2.05, b + 1.75, 3.35, b + 1.75, t["req"], BLUE, dy=0.06)
    arrow(ax, 3.35, b + 1.05, 2.05, b + 1.05, t["json"], GREY, dy=-0.3)
    arrow(ax, 5.8, b + 1.75, 6.75, b + 1.75, "SERVICE=WMS", GREEN, dy=0.06)
    arrow(ax, 6.75, b + 1.05, 5.8, b + 1.05, t["json"], GREY, dy=-0.3)
    arrow(ax, 9.7, b + 1.45, 10.05, b + 1.45, "", GREY, style="<|-|>")
    ax.add_patch(FancyBboxPatch((3.2, b + 0.12), 6.65, 2.68, boxstyle="round,pad=0.02,rounding_size=0.1",
                                fc="none", ec="#a0aec0", lw=1, ls="--"))
    ax.text(9.8, b + 0.17, t["private"], ha="right", va="bottom", fontsize=8.5, color="#718096", style="italic")
    if with_app:
        box(ax, 0.05, 0.05, 2.0, 0.95, t["app"], "", "#6b46c1")
        ax.text(1.05, 0.33, t["app2"].replace("\n", " "), ha="center", va="center", fontsize=8.5, color="#222")
        ax.add_patch(FancyArrowPatch((2.05, 0.5), (7.3, b + 0.35), arrowstyle="-|>", mutation_scale=14, lw=1.5,
                                     color="#6b46c1", connectionstyle="arc3,rad=0.1"))
        ax.text(5.0, 0.38, t["direct"], ha="center", va="center", fontsize=8.5, color="#6b46c1")
    fig.tight_layout(pad=0.2)
    name = "architecture_full" if with_app else "architecture_lizmap"
    fig.savefig(os.path.join(OUT, f"{name}_{lang}.png"))
    plt.close(fig)


def terrain(x, y):
    z = 180 + 0.012 * x
    z += 95 * np.exp(-((x - 900) ** 2 + (y - 1500) ** 2) / (2 * 420 ** 2))
    z += 120 * np.exp(-((x - 2900) ** 2 + (y - 700) ** 2) / (2 * 520 ** 2))
    z += 6 * np.sin(x / 190) * np.cos(y / 230)
    river = 1150 + 260 * np.sin(x / 700)
    return z - 38 * np.exp(-((y - river) ** 2) / (2 * 140 ** 2))


def sampling(lang):
    t = TXT[lang]
    verts = np.array([[300, 1700], [1500, 1300], [2300, 1700], [3300, 800]])
    seg = np.hypot(*np.diff(verts, axis=0).T)
    cum = np.concatenate([[0], np.cumsum(seg)])
    n = 26
    d = np.linspace(0, cum[-1], n)
    pts = np.array([np.interp(d, cum, verts[:, 0]), np.interp(d, cum, verts[:, 1])]).T
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 3.9), dpi=150, gridspec_kw={"width_ratios": [1, 1.25]})
    gx, gy = np.meshgrid(np.linspace(0, 3600, 300), np.linspace(400, 2200, 160))
    a1.contourf(gx, gy, terrain(gx, gy), levels=18, cmap="gist_earth", alpha=0.75)
    a1.contour(gx, gy, terrain(gx, gy), levels=18, colors="k", linewidths=0.3, alpha=0.4)
    a1.plot(verts[:, 0], verts[:, 1], color="#333", lw=2)
    a1.scatter(pts[:, 0], pts[:, 1], s=14, color="white", edgecolor="#c53030", zorder=3, linewidths=1.2)
    a1.scatter(verts[:, 0], verts[:, 1], s=42, color="white", edgecolor="#333", zorder=4, linewidths=1.5, label=t["vertex"])
    a1.set_title(t["map"], fontsize=11, fontweight="bold")
    a1.set_xticks([]); a1.set_yticks([]); a1.set_aspect("equal")
    z1 = terrain(pts[:, 0], pts[:, 1])
    z2 = z1 + np.where((d > 2300) & (d < 2800), 15, 0) + 2 * np.sin(d / 40)
    zc = np.interp(d, d[::3], z1[::3]) + 1.5
    a2.fill_between(d, z1, z1.min() - 15, color="#cdaa78", alpha=0.45, lw=0)
    a2.plot(d, z1, color="#7a5428", lw=2, label=t["mnt"])
    a2.plot(d, z2, color="#228b22", lw=1.5, label=t["mns"])
    a2.plot(d, zc, color="#d62728", lw=1.5, label=t["cop"])
    for k in range(n):
        a2.axvline(d[k], color="#c53030", lw=0.5, alpha=0.35)
    for name, z, c in ((t["mnt"], z1, "#7a5428"), (t["mns"], z2, "#228b22"), (t["cop"], zc, "#d62728")):
        a2.scatter(d, z, s=10, color=c, zorder=3)
    for v in cum:
        a2.axvline(v, color="#333", lw=1, ls=":")
    a2.set_ylim(z1.min() - 15, max(z2.max(), zc.max()) + 25)
    a2.set_xlim(0, cum[-1])
    a2.set_xlabel(t["dist"]); a2.set_ylabel(t["alt"])
    a2.set_title(t["profile"], fontsize=11, fontweight="bold")
    a2.legend(loc="upper left", fontsize=8.5, frameon=True)
    a2.text(cum[-1] / 2, z1.min() - 12, t["pts"], ha="center", va="bottom", fontsize=8.5, color="#c53030")
    fig.tight_layout(pad=0.4)
    fig.savefig(os.path.join(OUT, f"sampling_{lang}.png"))
    plt.close(fig)


def symbology(lang):
    t = TXT[lang]
    x = np.linspace(0, 1000, 200)
    z = 220 + 25 * np.sin(x / 160) + 12 * np.sin(x / 47)
    fig, axes = plt.subplots(1, 3, figsize=(11, 2.6), dpi=150, sharey=True)
    for ax, title, mode in zip(axes, (t["line"], t["below"], t["above"]), ("line", "below", "above")):
        lo, hi = z.min() - 15, z.max() + 15
        if mode == "below":
            ax.fill_between(x, z, lo, color="#cdaa78", alpha=0.6, lw=0)
        if mode == "above":
            ax.fill_between(x, z, hi, color="#8fb8de", alpha=0.6, lw=0)
        ax.plot(x, z, color="#7a5428" if mode != "above" else "#2b6cb0", lw=2)
        ax.set_ylim(lo, hi); ax.set_xlim(0, 1000)
        ax.set_title(title, fontsize=11, fontweight="bold")
        ax.set_xticks([]); ax.set_yticks([])
        for s in ax.spines.values():
            s.set_color("#bbb")
    fig.tight_layout(pad=0.4)
    fig.savefig(os.path.join(OUT, f"symbology_{lang}.png"))
    plt.close(fig)


def two_steps(lang):
    """Project layers first, then Copernicus at the same points (SAMPLES)."""
    t = TXT[lang]
    x = np.linspace(0, 3000, 40)
    z = terrain(np.interp(x, [0, 3000], [300, 3300]), np.interp(x, [0, 3000], [1700, 800]))
    fig, axes = plt.subplots(1, 2, figsize=(11, 2.8), dpi=150, sharey=True)
    for ax, step in zip(axes, (1, 2)):
        ax.plot(x, z, color="#7a5428", lw=2)
        ax.scatter(x, z, s=8, color="#7a5428")
        if step == 2:
            zc = z + 1.5 + 2 * np.sin(x / 300)
            ax.plot(x, zc, color="#d62728", lw=1.5)
            ax.scatter(x, zc, s=8, color="#d62728")
        ax.set_title(t["step1"] if step == 1 else t["step2"], fontsize=10, fontweight="bold")
        ax.set_xlabel(t["dist"])
        ax.set_xticks([0, 1000, 2000, 3000])
    axes[0].set_ylabel(t["alt"])
    fig.tight_layout(pad=0.4)
    fig.savefig(os.path.join(OUT, f"two_steps_{lang}.png"))
    plt.close(fig)


for language in ("fr", "en"):
    architecture(language, False)
    architecture(language, True)
    sampling(language)
    symbology(language)
    two_steps(language)
print("done")
