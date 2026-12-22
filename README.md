# MR FOX OS

MR FOX OS 0.1 is a responsive browser-based desktop environment for desktop and mobile browsers.

## Features
- MR FOX startup / boot screen and custom fox-lightning emblem
- Desktop icons, Start menu, taskbar, and movable app windows
- File Explorer with user-selected local files and sample file download
- Personalization settings
- Browser launcher for external websites
- Safe browser-based Terminal commands
- Local audio player
- System Monitor for browser-exposed capabilities and storage estimates
- PWA manifest and basic service worker

## Run locally
```bash
npm install
npm run dev
```

## Important limitations
This is a web desktop, not a bootable operating system. Browsers do not expose unrestricted access to system RAM, GPU identity, background processes, or all device files. System Monitor labels browser estimates and supported capabilities.

## Deploy
The GitHub Actions workflow builds and deploys to GitHub Pages on pushes to `main`. In repository Settings → Pages, choose **GitHub Actions** as the deployment source if it is not already selected.
