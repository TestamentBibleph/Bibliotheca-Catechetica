BIBLIOTHECA CATECHETICA
A static website: no server and no build step. Ten works, a search page and a Day/Night button.

PUBLISH ON GITHUB PAGES
1. Create a new public repository on GitHub.
2. Upload everything in this folder (index.html at the top level, plus the assets and search-data folders).
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
Your site appears at https://<your-username>.github.io/<repository>/ within a few minutes.
To preview on your own computer, run  python3 -m http.server  in this folder and open http://localhost:8000.
(Opening index.html directly also works for reading; the search page needs the local server or GitHub Pages.)

NOTES
- The site name, section names and short descriptions are in the generator (build.py) and can be changed.
- Fonts (Cormorant Garamond, Spectral, UnifrakturCook) load from Google Fonts; the site falls back to system serifs offline.
- All ornaments are original SVG drawings made for this site.
