import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButtonScript from "@/components/copy-button-script";
import PageTransition from "@/components/page-transition";
import { getAllPosts, getPostData } from "@/lib/mdx";
import styles from "../digest.module.css";

const BASE_URL = "https://til.varunyadav.com/digest";
const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts("digest").map(({ slug }) => ({ slug }));
}

async function getDigest(slug) {
  if (!getAllPosts("digest").some((post) => post.slug === slug)) {
    notFound();
  }
  return await getPostData("digest", slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getDigest(slug);
  return {
    alternates: {
      canonical: `${BASE_URL}/${slug}`,
      types: { "text/markdown": `${BASE_URL}/${slug}.md` },
    },
    description: post.desc,
    openGraph: {
      authors: ["Varun Yadav"],
      description: post.desc,
      publishedTime: post.date,
      title: post.title,
      type: "article",
      url: `${BASE_URL}/${slug}`,
    },
    title: `${post.title} - Varun Yadav`,
  };
}

export default async function DigestEdition({ params }) {
  const { slug } = await params;
  const post = await getDigest(slug);
  const posts = getAllPosts("digest");
  const index = posts.findIndex((entry) => entry.slug === slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <PageTransition>
      <article className={`notes-home ${styles.digest}`}>
        <Link className={styles.back} href="/digest">
          ← All digests
        </Link>
        <header className={`notes-intro font-sans ${styles.articleHeader}`}>
          <h1>{post.title}</h1>
          <p className={styles.meta}>
            <time dateTime={post.date}>
              {dateFormat.format(new Date(post.date))}
            </time>
            <span aria-hidden="true"> · </span>
            {post.readingTime.text}
          </p>
          <p className="notes-description">{post.desc}</p>
        </header>
        <div
          className={`prose dark:prose-invert ${styles.body}`}
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Trusted local Markdown, processed on the server like blog notes.
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <footer className={styles.articleFooter}>
          <nav aria-label="Other digests" className={styles.neighbors}>
            {newer && (
              <Link href={`/digest/${newer.slug}`}>← Newer: {newer.title}</Link>
            )}
            {older && (
              <Link href={`/digest/${older.slug}`}>Older: {older.title} →</Link>
            )}
          </nav>
          <a className="follow-feed" href="/feed.xml">
            Follow notes and digests via RSS
          </a>
        </footer>
      </article>
      <CopyButtonScript />
    </PageTransition>
  );
}
