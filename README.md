# Living from Wholeness

The website of Dorota Klimowicz, livingfromwholeness.ca.

## Where the words live

Every page's text is in the `content` folder, one file per page:

| Page | File |
|---|---|
| Home | content/home.md |
| About Dorota | content/about.md |
| The Practice | content/practice.md |
| Working Together | content/working-together.md |
| A Moment with Dorota | content/a-moment-with-dorota.md |
| The Art of Living | content/the-art-of-living.md |
| A Constellation of Gifts | content/a-constellation-of-gifts.md |
| Connect | content/connect.md |

Inside a page file:

- A blank line starts a new paragraph.
- `## Heading` makes a section heading.
- `> A line` sets a line apart in large italic type.
- `- Item` makes a list.
- `![Caption](photo-name.jpg)` places a photo from `public/images` with its caption.

Session and retreat prices, the email address and the menu are in `src/lib/site.ts`.

## Photos and recordings

- Photos go in `public/images`.
- The spoken welcome goes in `public/audio/welcome.m4a`. The player appears automatically once the file is there.

## Private preview

While `preview: true` in `src/lib/site.ts`, search engines are asked not to list the site. Set it to `false` at launch.
