import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Feed } from "feed";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXT_REGEX = /\.mdx?$/u;
const SITE_URL = "https://til.varunyadav.com";

function toValidDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? null : date;
}

async function generate() {
  const feed = new Feed({
    author: {
      email: "hi@varunyadav.com",
      link: "https://varunyadav.com",
      name: "Varun Yadav",
    },
    copyright: `All rights reserved ${new Date().getFullYear()}, Varun Yadav`,
    description: "Technical notes and periodic digests by Varun Yadav.",
    favicon: `${SITE_URL}/favicon.ico`,
    feedLinks: {
      rss2: `${SITE_URL}/feed.xml`,
    },
    generator: "Feed for Node.js",
    id: `${SITE_URL}/`,
    image: `${SITE_URL}/avatar.png`,
    language: "en",
    link: `${SITE_URL}/`,
    title: "Varun Yadav - TIL",
    updated: new Date(),
  });

  const collections = await Promise.all(
    ["blog", "digest"].map(async (type) => {
      const contentDir = path.join(__dirname, "..", "data", type);
      const entries = await fs.readdir(contentDir, { withFileTypes: true });
      return await Promise.all(
        entries
          .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
          .map(async ({ name }) => {
            const content = await fs.readFile(
              path.join(contentDir, name),
              "utf8"
            );
            const { data } = matter(content);
            const slug = name.replace(EXT_REGEX, "");
            return {
              date: toValidDate(data.date) ?? new Date(),
              description: typeof data.desc === "string" ? data.desc : "",
              title: data.title,
              url: `${SITE_URL}/${type}/${slug}`,
            };
          })
      );
    })
  );
  const posts = collections.flat();

  posts.sort((a, b) => b.date - a.date);

  for (const post of posts) {
    feed.addItem({
      author: [
        {
          email: "hi@varunyadav.com",
          link: "https://varunyadav.com",
          name: "Varun Yadav",
        },
      ],
      content: post.description,
      date: post.date,
      description: post.description,
      id: post.url,
      link: post.url,
      title: post.title,
    });
  }

  await fs.writeFile("./public/feed.xml", feed.rss2());
}

generate();
