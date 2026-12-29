# Dragon Academy – Kian & Tavi Edition (V5)

Dragon Academy is a small bilingual (English / Filipino), offline-friendly learning website for a child who benefits from clear visual choices, short activities, sound prompts and flexible ways to answer.

It uses two original project companions, Kian the explorer and Tavi the turquoise dragon. It is a practice companion, not a diagnostic tool, school placement test or replacement for his SPED teacher's plan.

## What's new in V5

### A guided, personalized learning trail

The home screen now gives one clear recommended mission and a visual adventure map. It starts with three simple starting activities and rotates among them:

1. **Reading and sounds:** Letter & Sound Explorer.
2. **Thinking:** Picture Detective.
3. **Numbers:** Count the Dragon Eggs.

The child answers the questions, and at the end a grown-up can record how the activity went:

- **By himself:** completed without adult help.
- **With a little help:** needed a hint or reminder.
- **Together:** completed side by side with an adult.

After **two independently completed sessions** for a skill, the next activity in that learning lane becomes the recommended mission. If the child needed help, that skill stays available for more practice. The path rotates between reading, puzzles and numbers so one skill does not take over every session.

Question order is shuffled for each session. The app also stores the percentage of answers correct on the first try as a practice observation. A grown-up's support rating is still important: the website cannot know whether a child was prompted, pointed to an answer, or received help away from the screen.

### SPED teacher guidance

The Grown-up Corner includes controls to choose a starting point for reading, puzzles and numbers. A teacher or caregiver can also write short practice notes or goals. Examples include:

- Current letter-sound combinations being practised.
- Whether to begin with picture matching or patterns.
- Counting range or number operations being practised.
- Communication goals such as asking for help or requesting a break.

Use the starting points recommended by his SPED teacher. Changing a starting point adjusts the website's practice sequence; it does not assess or diagnose the child.

### Videos play inside the website

Press a video card's **Watch here** button to display the player inside Dragon Academy. It does not intentionally open a separate browser tab. The player uses YouTube's privacy-enhanced embed domain and opens inside the page, not a new tab. Some publishers disable embedded playback; if that happens, choose another video or ask a grown-up to help.

- Alphablocks – letter sounds: https://www.youtube.com/watch?v=0FnPvbIXAtk
- Numberblocks – number patterns: https://www.youtube.com/watch?v=6DDbzqYKNh0
- DepEd TV – Kinder Episode 1 (Pagkilala sa Sariling Pangalan at Kasarian): https://www.youtube.com/watch?v=x5WEpnJgfM0
- How to Train Your Dragon – official DreamWorks DVD trailer: https://www.youtube.com/watch?v=KZtbJ_I9IFM

**Streaming videos need Wi-Fi.** YouTube or a publisher may disable embedding for a specific video, restrict it by region, or require sign-in; in that case the in-page player may show an error. The video content itself is streamed from its publisher and is not stored in this project. Movie trailers are not full movies, and no film footage is copied into the website files.

### Child-friendly interaction

- Large activity choices and one question at a time.
- Tap an answer or optionally type it.
- Hear the prompt, letter sound or example word with the device's speech voice when supported.
- English / Filipino language switch.
- Communication cards for asking for help, requesting a break and asking someone to repeat.
- No timer, no microphone, no forced speaking and no penalty for wrong answers.

## Run locally

Open `index.html` in a browser to try the basic activities. For proper offline/PWA testing, run the folder through a local web server such as XAMPP or publish it over HTTPS. Service workers do not run from an ordinary `file://` page.

## Publish or update on GitHub Pages

1. Download and extract the ZIP.
2. Create a GitHub repository named `dragon-academy` (or use your existing repository).
3. Upload **all files from this folder** into the repository root. Do not upload only the ZIP file.
4. If updating, replace the existing files with these V5 files, including `sw.js`.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
7. Open the published site while online and refresh it once so the new V5 service-worker cache can be installed.

## Offline and progress notes

- After the site has loaded online and the service worker has cached it, the learning activities and local character art can work offline on that device.
- Streaming videos need Wi-Fi.
- The device's installed speech voices determine whether read-aloud works offline and which English / Filipino voices are available.
- Stars, activity completions, learning observations, teacher starting points and teacher notes are stored in the browser's local storage on that device.
- Progress does **not** automatically synchronize between a phone and computer. Each device has its own saved progress.

## Important learning note

Two independently completed sessions are a simple rule for deciding when to show a next activity, not proof that a skill is mastered. Keep sessions short, let the child use appropriate supports, and follow the goals and teaching sequence agreed with his SPED teacher. The grown-up can change the starting point at any time.

## Copyright and project characters

Kian and Tavi and the supplied illustration are original project characters/artwork. Dragon Academy is not affiliated with DreamWorks or Universal. The project does not include copyrighted How to Train Your Dragon character artwork, music, movie scenes or full movie files. It embeds an official/publisher-hosted trailer as an optional break video.
