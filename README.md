# Custom 404

A small, static, friendly 404 landing page served by Nginx.

## Files

- `html/index.html` — page markup
- `html/style.css` — layout and styling
- `html/script.js` — back-button behaviour
- `compose.yaml` — Docker deployment

## Preview locally

You can open `html/index.html` directly in a browser, or run a local web server from the `html` directory:

```bash
python -m http.server 8080
```

Then visit <http://localhost:8080>.

## Run with Docker

The Compose file expects an existing external Docker network named `home-server`.

```bash
docker compose up -d
```

The container serves the page on port 80 inside the `home-server` network. In Nginx Proxy Manager, forward the wildcard Proxy Host to:

- Scheme: `http`
- Forward hostname: `custom-404`
- Forward port: `80`

No host port is published.

## Notes

- This is a static page; no build step or application backend is required.
- The page's “Take me home” link points to `/`. Change it in `html/index.html` if you want a different destination.
- Google Fonts are loaded remotely. The page falls back to system fonts if they are unavailable.
