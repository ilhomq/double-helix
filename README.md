# Double Helix — Magnetic Particle Website

A responsive 3D website that displays `double_helix_magnetic_particles.glb` using Three.js.

## Deploy to Vercel through GitHub

1. Create a new repository on GitHub.
2. Upload **all files and folders inside this project**. Upload the GLB file alongside `index.html`, `style.css`, and `main.js`.
3. In Vercel, choose **Add New → Project** and import that GitHub repository.
4. Leave Framework Preset as **Other**.
5. Leave Build Command and Output Directory empty (or use `.` as the output directory if Vercel asks).
6. Click **Deploy**.

No build step is required. The site loads Three.js from a CDN, so visitors need an internet connection.

## Local preview

Because this uses JavaScript modules, open it through a local web server rather than opening `index.html` as a file. For example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
double-helix-website/
├── index.html
├── style.css
├── main.js
├── README.md
└── assets/
    └── double_helix_magnetic_particles.glb
```
