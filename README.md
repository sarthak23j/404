# cr1t.dev 404 Page

Lightweight, self-hosted HTTP `404` fallback page for `*.cr1t.dev`, served via `nginx:alpine` behind Nginx Proxy Manager (NPM) and managed with Arcane / Docker Compose.

## Features
- Genuine **HTTP 404** status for `/` and arbitrary unmatched paths on any subdomain (`server_name _`).
- Serves local static assets (`/styles.css`, `/script.js`, `/favicon.svg`) with HTTP `200` and `/healthz` with `200`.
- Zero external dependencies or CDNs.
- Safely displays the requested hostname client-side via `textContent`.
- Responsive dark UI with subtle animations and `prefers-reduced-motion` support.
- Hardened container (`read_only: true`, `tmpfs`, `no-new-privileges`, `server_tokens off`, CSP and security headers).

## Structure
```text
.
├── docker-compose.yml
├── nginx.conf
└── html/
    ├── 404.html
    ├── styles.css
    ├── script.js
    └── favicon.svg
```

## Deployment (Arcane + Docker Compose)
1. Ensure the external Docker network `home-server` exists:
   ```bash
   docker network ls | grep home-server
   ```
   (Create it if needed: `docker network create home-server`.)
2. Point Arcane to this repository/directory and deploy `docker-compose.yml`.
   - No host ports are published; Nginx listens on port `80` internally on `home-server`.

## Nginx Proxy Manager (NPM) Setup
Configure a catch-all / wildcard proxy host:
- **Domain Names:** `*.cr1t.dev`
- **Scheme:** `http`
- **Forward Hostname / IP:** `cr1t-404`
- **Forward Port:** `80`
- **SSL:** Attach your wildcard certificate for `*.cr1t.dev` (enable **Force SSL** if desired).

## Verify
```bash
curl -I https://does-not-exist.cr1t.dev/some/path
```
Expected: `HTTP/2 404` (or `HTTP/1.1 404 Not Found`), while `/styles.css`, `/script.js`, `/favicon.svg`, and `/healthz` return `200`.

> **Note:** On container startup, `nginx:alpine`'s built-in `10-listen-on-ipv6-by-default.sh` script may log a harmless warning because `default.conf` is mounted read-only. This can be ignored.
