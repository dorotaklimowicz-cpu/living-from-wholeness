import fs from "node:fs";
import path from "node:path";

/*
  Each page's words live in /content/<page>.md so they can be edited as plain text.

  The format is deliberately small:
    ---            front matter (title, subtitle, eyebrow, hero, heroCaption, description)
    ## Heading     section heading
    ### Heading    smaller heading
    > A line       a set-apart line, in italic display type
    - Item         list item
    ![Caption](file.jpg)        a photograph with its caption
    ![wide|Caption](file.jpg)   a wider photograph
    {{name}}       a special block (audio, sessions, retreat-prices, explore, constellation, contact)
    anything else  a paragraph (blank line between paragraphs)
*/

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "line"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; caption: string; wide: boolean }
  | { type: "special"; name: string };

export type Page = {
  meta: Record<string, string>;
  blocks: Block[];
};

export function loadPage(slug: string): Page {
  const file = path.join(process.cwd(), "content", `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

  const meta: Record<string, string> = {};
  let body = raw;
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    body = raw.slice(fm[0].length);
  }

  const blocks: Block[] = [];
  for (const chunk of body.split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ type: "list", items: lines.map((l) => l.slice(2)) });
      continue;
    }

    for (const line of lines.length > 1 && lines.every((l) => /^(>|##|!\[|\{\{)/.test(l)) ? lines : [lines.join(" ")]) {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/^\{\{\s*([\w-]+)\s*\}\}$/))) blocks.push({ type: "special", name: m[1] });
      else if (line.startsWith("### ")) blocks.push({ type: "h3", text: line.slice(4) });
      else if (line.startsWith("## ")) blocks.push({ type: "h2", text: line.slice(3) });
      else if (line.startsWith("> ")) blocks.push({ type: "line", text: line.slice(2) });
      else if ((m = line.match(/^!\[(wide\|)?(.*?)\]\((.+?)\)$/)))
        blocks.push({ type: "image", wide: Boolean(m[1]), caption: m[2], src: m[3] });
      else blocks.push({ type: "p", text: line });
    }
  }
  return { meta, blocks };
}
