# Dragon Academy

Dragon Academy is a small, bilingual (English/Filipino), offline-friendly learning website. It is designed to be a calm practice companion for young learners who enjoy pictures, puzzles, words, and numbers.

## Included

- English and Filipino interface and activity prompts.
- Picture choices and puzzle activities for early reading, first letters, syllables, counting, patterns, story comprehension, and simple maths.
- Several ways to respond: tap a choice or type an answer. A grown-up can also read/accept a spoken or pointed answer outside the website.
- Optional browser text-to-speech for the prompt. No microphone or speech recording is used.
- No countdowns, speed tests, negative score, or required speaking.
- Simple stars and completed-puzzle progress saved in the current browser.
- PWA/service-worker caching so the main learning activities can be used offline after the site has been opened once while online.
- Curated links to selected learning videos and the official How to Train Your Dragon trailer.

## Run locally

The simplest way is to open `index.html` in a browser. For service-worker/offline testing, serve the folder from `localhost` (for example with XAMPP) or publish it over HTTPS.

## Publish on GitHub Pages

1. Create a new GitHub repository named `dragon-academy` (or another name).
2. Upload all files from this folder into the repository root. Do not upload only the ZIP file.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the published website once while online so the browser can cache the app files.
6. On a phone, open the GitHub Pages link and use the browser's **Add to Home Screen** / **Install** option if available.

## Offline and progress notes

- The activities and site interface can work offline after the app has been loaded once and cached.
- Streaming videos need Wi-Fi. This site does not copy, download, or store third-party videos.
- Browser speech voices depend on the device. The read-aloud button is optional; if no voice is available, the activity still works normally.
- Stars and completed activities are stored locally in the browser on each device. Progress does not automatically sync between phone and computer.

## Learning and accessibility notes

- Start with whichever activities feel comfortable. The activity names are not a grade placement or assessment.
- Keep sessions short, allow thinking time, and offer a break whenever needed.
- The site is not a diagnostic tool or a replacement for school/SPED instruction. A parent or caregiver can ask the child's SPED teacher which current learning goals to reinforce at home.
- The child is not required to speak. A grown-up can accept pointing, typing, tapping, or spoken responses.

## Video links

- Alphablocks selected phonics video: https://www.youtube.com/watch?v=MBdT_4oRg70
- Numberblocks selected number video: https://www.youtube.com/watch?v=6DDbzqYKNh0
- DepEd TV Kinder–Grade 3 collection: https://sites.google.com/deped.gov.ph/depedtv/kinder-grade-3
- Licensed How to Train Your Dragon (2010) movie scene on Movieclips: https://www.youtube.com/watch?v=jFQUE_6Zhn0
- DreamWorks official franchise page: https://www.dreamworks.com/how-to-train-your-dragon

## Copyright

The visual theme is an original dragon-adventure design and is not affiliated with DreamWorks or Universal. No copyrighted movie scenes, clips, music, or character artwork are bundled. The movie-break link opens a licensed movie scene hosted by Movieclips and the official DreamWorks franchise page. No movie footage is stored in this project.
