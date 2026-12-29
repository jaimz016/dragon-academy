# Dragon Academy

A small responsive, offline-friendly learning website for early learners (Kinder–Grade 3). Built with plain HTML, CSS, and JavaScript. No Node.js, build step, database, or account required.

## Run locally
Open `index.html` in a browser. Lessons, games, and progress work locally. Service-worker offline caching requires serving over HTTPS or localhost.

## Publish on GitHub Pages
1. Create a new GitHub repository (for example `dragon-academy`).
2. Upload all files in this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Open the provided URL once while online; then the app shell and lessons can be cached for offline use.
6. On a phone, open the URL in the browser and choose **Add to Home Screen** / **Install app** when available.

## Offline notes
The learning activities and progress (stored in that browser/device using localStorage) work offline after the site has been loaded and cached. Progress does not automatically sync between devices. Streaming videos need Wi-Fi/data. The site links to official educational channels and DepEd TV rather than copying videos. Use the video service's own official offline-download feature where available and permitted.

## Movie content
No copyrighted movie clips or full movies are bundled. The video page links to an official How to Train Your Dragon trailer. Add only content you own or have permission to distribute.

## Customization
Edit lesson data and questions in `app.js`. Change colors and layout in `style.css`. This project uses original text and a dragon-adventure visual theme; it is not affiliated with DreamWorks or Universal.
