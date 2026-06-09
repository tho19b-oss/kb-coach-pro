# KB-Coach Pro — 15-Minuten Kettlebell-System (12 kg)

Minimalistische, installierbare **PWA** für das 15-Minuten-Training nach George
Thomas: Workout **A** (Kraft-Zirkel) und Workout **B** (Power/Cardio per EMOM
oder Intervall) im Wechsel. Geführter Timer, Sprach-Coach, Verlauf mit
Mini-Diagramm und ein optionaler **KI-Coach** (Google Gemini). Premium-Dark-Design
mit neongrünen Akzenten. Alle Daten bleiben lokal auf dem Gerät (`localStorage`).

## Dateien

| Datei | Zweck |
|-------|-------|
| `index.html` | Komplette App (Markup + Logik in einer Datei) |
| `manifest.json` | PWA-Manifest (Standalone, Icons, Farben) |
| `sw.js` | Service Worker: Offline-Shell + sauberer Update-Mechanismus |
| `icon.svg` | Vektor-Icon (Favicon + Manifest) |
| `icon-192.png`, `icon-512.png` | Android-/Manifest-Icons (auch maskable) |
| `apple-touch-icon.png` | **iPhone-Homescreen-Icon** (iOS akzeptiert kein SVG!) |
| `.nojekyll` | sagt GitHub Pages: Dateien 1:1 ausliefern, kein Jekyll |
| `vendor/` | **Lokal gebündelte Libs** (Tailwind, FontAwesome, Inter) → 100 % offline, kein CDN nötig |

## Aufs Handy bringen (GitHub Pages)

1. Repo `kb-coach-pro` auf GitHub anlegen, diese Dateien hochladen (oder pushen).
2. **Settings → Pages → Branch: `main` / Root** aktivieren.
3. Die URL `https://<user>.github.io/kb-coach-pro/` am Handy öffnen →
   Browser-Menü → **„Zum Startbildschirm hinzufügen"**.
4. Fertig: startet randlos im Standalone-Modus, mit neongrünem Kettlebell-Icon,
   und läuft nach dem ersten Laden **komplett offline** — Tailwind, FontAwesome
   und die Inter-Schrift sind lokal in `vendor/` gebündelt (kein CDN). Nur die
   Technik-Hinweise des KI-Coachs brauchen Internet.

> Wichtig: alle Pfade sind **relativ** (`manifest.json`, `sw.js`, `icon-*.png`),
> damit es im Unterordner `…/kb-coach-pro/` funktioniert. Keine führenden `/`.

## KI-Coach (optional)

Der Google-Gemini-Schlüssel wird **nicht** im Code hinterlegt (die App liegt
öffentlich auf Pages). Beim ersten Klick auf ein KI-Feature fragt die App den Key
ab und speichert ihn **nur lokal** (`localStorage`, Schlüssel `kb_gemini_key`).
Key holen: [aistudio.google.com](https://aistudio.google.com) → „Get API key".
Ändern/Löschen jederzeit über **KI-Coach → „Gemini API-Key eingeben / ändern"**.

## Updates

- Der **🔄-Button** oben rechts aktualisiert den Service Worker, leert alle Caches
  und lädt neu — falls mal etwas hängt.
- Die App-HTML wird ohnehin **network-first** geladen, neue Deploys greifen also
  beim nächsten Start automatisch.
- Bei größeren Änderungen an gecachten Dateien die Cache-Version in `sw.js`
  hochzählen (`kb-coach-pro-v1` → `-v2`), dann werden alte Caches sauber entsorgt.

## Lokal testen (Windows, ohne Node/Python)

Über den Preview-Server dieses Projekts:
`.claude/launch.json` → Config **`kb-coach-pro`** (Port 8772, statischer
PowerShell-Server). Service Worker & Manifest funktionieren über `localhost`.
