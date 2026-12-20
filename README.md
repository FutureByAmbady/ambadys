# Ambady S Portfolio

A React + Vite portfolio for Ambady S, organized for maintainable updates and deployment.

## Run locally

From this folder:

```bash
npm run dev
```

The root commands forward to the Vite application in `vite-project/`.

## Project structure

```text
portfolio/
├── vite-project/
│   ├── public/assets/       # Portfolio images and resume
│   ├── src/
│   │   ├── components/      # Header, Hero, Projects, Contact, etc.
│   │   ├── data/            # Centralized portfolio content
│   │   ├── hooks/           # Reusable React hooks
│   │   ├── styles/          # Design tokens
│   │   ├── App.jsx          # Page composition
│   │   └── App.css          # Component and layout styles
│   └── index.html           # Vite document shell
├── legacy-static/           # Previous one-file version for reference
└── index.backup.html        # Backup of the previous root entry
```

## Build for production

```bash
npm run build
```

Update project copy, skills, links, experience, and certifications in:

```text
vite-project/src/data/portfolio.js
```
