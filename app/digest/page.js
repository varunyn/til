import Link from "next/link";
import PageTransition from "@/components/page-transition";
import { getAllPosts } from "@/lib/mdx";
import styles from "./digest.module.css";

export const metadata = {
  alternates: { canonical: "https://til.varunyadav.com/digest" },
  description:
    "Things I read, tried, built, and found worth sharing. A periodic digest by Varun Yadav.",
  title: "Digest - Varun Yadav",
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export default function DigestArchive() {
  const posts = getAllPosts("digest");
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <PageTransition>
      <div className={`notes-home font-sans ${styles.digest}`}>
        <header className="notes-intro">
          <h1>Digest</h1>
          <p className="notes-description">
            Things I read, tried, built, and found worth sharing. A little
            context with each link, collected whenever there’s enough to share.
          </p>
          <a className="follow-feed" href="/feed.xml">
            Follow via RSS
          </a>
        </header>

        {years.map((year) => (
          <section
            aria-labelledby={`year-${year}`}
            className={styles.year}
            key={year}
          >
            <h2 id={`year-${year}`}>{year}</h2>
            <ul className={styles.editions}>
              {posts
                .filter((post) => post.date.startsWith(year))
                .map((post) => (
                  <li key={post.slug}>
                    <Link
                      className={styles.edition}
                      href={`/digest/${post.slug}`}
                    >
                      <time dateTime={post.date}>
                        {dateFormat.format(new Date(post.date))}
                      </time>
                      <div>
                        <h3>{post.title}</h3>
                        <p>{post.desc}</p>
                      </div>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
        {posts.length === 0 && (
          <p className={styles.empty}>
            The first digest is on its way. In the meantime, explore the{" "}
            <Link href="/">notes</Link>.
          </p>
        )}

        <aside className={styles.earlier}>
          <h2>Before the digest</h2>
          <p>
            I started collecting discoveries in monthly recaps on my main blog.
          </p>
          <a href="https://varunyadav.com/monthly-recap-october-2024/">
            Read the October 2024 recap ↗
          </a>
        </aside>
      </div>
    </PageTransition>
  );
}
