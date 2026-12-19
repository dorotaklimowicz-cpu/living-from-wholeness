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
- Make each change as its own pull request with a short plain-language title, so Dorota can view the Vercel preview link before merging.
