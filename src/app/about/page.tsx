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
            <p>“Among many standouts, I appreciate a rare and powerful person who has been through the depths of the human journey and found the most precious gems in the darkness and light.</p>
            <p>Dorota transmits from her profound Soul Heart, a tsunami of Grounded All Inclusive Joy that can only come from such an all inclusive Heart.”</p>
          </blockquote>
          <figcaption>Lawrence Conlan</figcaption>
        </figure>
      </section>
    </>
  );
}
