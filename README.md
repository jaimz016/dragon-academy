# Dragon Academy – Kian & Tavi Edition

A bilingual (English/Filipino), offline-friendly learning website for early reading, communication practice, number skills and thinking puzzles. The adventure features two original companions: **Kian**, a young sky-island explorer, and **Tavi**, a friendly turquoise dragon.

## What's included

- An original Kian & Tavi illustration bundled locally in `companions.jpg`.
- English and Filipino interface and learning prompts.
- **Letter & Sound Explorer** with M, S and B practice. Each round shows a large uppercase/lowercase letter, a sample picture and word, plus separate buttons to hear the approximate letter sound and the example word.
- Communication choice cards for asking for help, requesting a break and asking someone to repeat; picture understanding, first-letter matching, syllables, counting, patterns, story comprehension, simple addition/subtraction, vocabulary and sentence activities.
- Ways to respond: tap a picture/answer or type. A grown-up can also accept pointing or spoken answers outside the website. Speaking to the device is not required.
- Optional browser read-aloud using the device's built-in speech voices. No microphone or speech recording is used.
- No timers, speed tests or penalty points.
- Stars and completed activities saved locally in the current browser.
- PWA/service-worker caching for the website, character image and activities after the first successful online load.
- Curated external links to learning videos and the official How to Train Your Dragon franchise page for a grown-up-supervised break.

## Run locally

Open `index.html` in a browser to try the page. For offline/PWA testing, serve the folder through `localhost` (for example, with XAMPP) or publish it over HTTPS. Service workers do not run from an ordinary `file://` page.

## Publish on GitHub Pages

1. Create a GitHub repository named `dragon-academy` (or choose another name).
2. Upload **all files from this folder** into the repository root. Do not upload only the ZIP file.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the published site once while online so the browser can cache the app files.
6. On a phone, open the published link and use the browser's **Add to Home Screen** / **Install** option if available.

## Audio notes

The sound buttons use the browser's speech-synthesis feature and the voices installed on the device. Voice availability and pronunciation vary by browser, operating system and language pack. The letter cues (for example, “mmm”, “sss” and “buh”) are approximate spoken guides, not studio-recorded phoneme sounds. A SPED/reading teacher's preferred sound model should take priority. On some devices, speech voices may require an internet connection even when the website itself is cached for offline use.

## Offline and progress notes

- After the site is opened online and the service worker finishes caching, the core activities and local character art can work offline on that same device.
- Streaming videos need Wi-Fi. The project does not copy, download, or store third-party videos.
- Browser speech voices may or may not work offline; this depends on the device's installed voices.
- Stars and completed activities are stored locally in the browser on each device. Progress does not automatically sync between a phone and computer.

## Learning and accessibility notes

- The activity labels are not a grade placement or assessment. Begin with the easiest-looking activity and repeat it as needed.
- Keep sessions short, allow thinking time, offer choices and breaks, and praise effort.
- He can answer by tapping, typing, pointing, or telling a grown-up. The site does not require speech and does not request microphone access.
- Coordinate letter sounds, vocabulary and communication practice with his SPED teacher so the website reinforces the same targets.
- This is a home-practice companion, not a diagnostic tool or a replacement for SPED instruction.

## External video links

- Alphablocks selected phonics video: https://www.youtube.com/watch?v=MBdT_4oRg70
- Numberblocks selected number video: https://www.youtube.com/watch?v=6DDbzqYKNh0
- DepEd TV Kinder–Grade 3 collection: https://sites.google.com/deped.gov.ph/depedtv/kinder-grade-3
- DreamWorks official How to Train Your Dragon page: https://www.dreamworks.com/how-to-train-your-dragon

## Copyright

Kian, Tavi and the bundled illustration are original project characters/artwork. The website is not affiliated with DreamWorks or Universal. No How to Train Your Dragon movie footage, music, logos or character artwork is bundled. The external franchise link is for a grown-up to choose an authorized trailer or clip.
