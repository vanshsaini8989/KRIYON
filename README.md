# KRIYON — Technology for Every Farmer
Static site (HTML, CSS, JS, Three.js r128, GSAP + ScrollTrigger via cdnjs). No backend.
## Run locally
`python3 -m http.server 8000` then open http://localhost:8000
## Deploy on GitHub Pages
1. Create a repo and push the contents of this folder to `main`.
2. Settings > Pages > Source: Deploy from branch > `main` / root > Save.
3. Site goes live at `https://<user>.github.io/<repo>/`. For a custom 404, `404.html` is used automatically.
## To finish before launch
- Set `KRIYON_EMAIL` in `assets/js/main.js` (empty = form sends via WhatsApp).
- Add verified results, certificates and photos on achievements.html and team.html.
- Add measured technical specs on technology.html and the origin story on about.html.
