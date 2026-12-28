"use client";

import styles from "./aurelia.module.css";

export default function Poem({ title, body }: { title: string; body: string }) {
  return (
    <details name="aurelia-poems">
      <summary onClick={(event) => {
        event.preventDefault();
        const heading = event.currentTarget;
        const item = heading.closest("details")!;
        const opening = !item.open;
        item.closest("section[aria-labelledby='aurelia']")?.querySelectorAll("details[open]").forEach(other => {
          other.removeAttribute("open");
        });
        item.open = opening;
        if (opening) heading.scrollIntoView({ block: "start" });
      }}>{title}</summary>
      <div className={styles.verse}>
        {body.split("\n\n").map((stanza, index) => stanza === "---" ? (
          <hr key={index} />
        ) : (
          <p key={index}>
            {stanza.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
              if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
              if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
              return part;
            })}
          </p>
        ))}
      </div>
      <button className={styles.close} type="button" onClick={(event) => {
        const item = event.currentTarget.closest("details")!;
        item.open = false;
        const heading = item.querySelector("summary");
        heading?.focus({ preventScroll: true });
        heading?.scrollIntoView({ block: "center" });
      }}>Close poem ↑</button>
    </details>
  );
}
