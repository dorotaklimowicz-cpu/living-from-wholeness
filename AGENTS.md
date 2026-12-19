# Instructions for AI assistants working on this website

This is the website of Dorota Klimowicz, Living from Wholeness (livingfromwholeness.ca). Dorota will ask for changes in plain language. She is not a programmer, so explain what you changed in simple words and never ask her to run commands.

## Where things are
- All page text: `content/*.md`, one file per page (see README.md for the format and the table of pages).
- Prices, menu, email address, and the preview switch: `src/lib/site.ts`.
- Photos: `public/images/`. When adding a photo, also add its width and height to `src/lib/image-sizes.json`.
- The spoken welcome: `public/audio/welcome.m4a`.
- Colours and fonts: `src/app/globals.css`. The palette is Dorota's and must not change unless she asks.

## Rules
- Dorota's words are final. Change only what she asks; never rewrite, shorten or "improve" her copy.
- Keep the design calm and spacious. Don't add animations, pop-ups, chat widgets or new fonts unless she asks.
- Never autoplay audio or video.
- Don't add tracking or analytics without her explicit request.
- Before finishing, run `npm run build` and make sure it succeeds.
- Show Dorota every change before it goes live:
  - Working on her computer: run the site locally (`npm run dev`), give her the http://localhost:3000 link to look at, and publish only when she says so. Publishing means commit with a plain-language message and push to `main`. Vercel then updates the live site in about a minute.
  - Working in the cloud (Claude Code on the web, Codex): open a pull request. She uses the Vercel preview link on it and merges when happy.
- If something breaks, tell her plainly and offer to undo the last change. Everything is in git, so nothing is ever lost.
