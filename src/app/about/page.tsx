import PageView, { pageMetadata } from "@/components/PageView";

import styles from "./reflection.module.css";

export const metadata = pageMetadata("about");

export default function Page() {
  return (
    <>
      <PageView slug="about" />
      <section className={styles.reflection} aria-labelledby="in-the-eyes-of-one-another">
        <h2 id="in-the-eyes-of-one-another">In the Eyes of One Another</h2>
        <figure>
          <blockquote>
            <p>“I have had the privilege of knowing Dorota through some very challenging and soul-searching experiences, both in groups and one-on-one.</p>
            <p>Among the many things that stand out to me, I appreciate a rare and powerful person who has been through the depths of the human journey and found the most precious gems in the darkness and light.</p>
            <p>Dorota transmits from her profound Soul Heart a tsunami of grounded, all-inclusive joy that can only come from such an all-inclusive Heart.</p>
            <p>Her true humanity, humility and wisdom are unquestionably rare. They support even the most protected or shy parts of one’s life in being transformed and recycled into freedom and love.”</p>
          </blockquote>
          <figcaption>
            Lawrence Conlan, D.C., NMD
            <br />
            <small>Coach and retreat facilitator</small>
          </figcaption>
        </figure>
        <figure id="ana-maria-desai" style={{ marginTop: "2rem", scrollMarginTop: "1.5rem" }}>
          <blockquote>
            <p>“For decades, Dorota has explored her own inner architecture and studied, with endless curiosity, what it means to be human. Along the way, she has unburdened herself to such a degree that what remains is pure presence: vast, loving, welcoming, feminine and vibrant.</p>
            <p>She is audacious, with the capacity to see into your depth and to stay there with you, without flinching and without needing you to be any different. In her company, what you had hidden or forgotten in yourself begins to feel welcome again.</p>
            <p>What touches me most is that she lives what she offers. The sacred and the ordinary sit at the same table with her: a deep conversation, a cup of coffee, a burst of laughter. You come away feeling more whole, more alive and more at home within yourself.</p>
            <p>To be accompanied by Dorota is a gift. I hope you give it to yourself.”</p>
          </blockquote>
          <figcaption>
            Ana-Maria G. Desai
            <br />
            <small>Master Certified Coach / Embodied Transformation Guide</small>
          </figcaption>
        </figure>
      </section>
    </>
  );
}
