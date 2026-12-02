# Changelog

## [Unreleased]

### Added

- Browse dated digests of discoveries, links, and project updates in a dedicated archive, with mobile navigation, search, RSS, and Markdown copies.

- Add year selection and links to dated entries to the Now-page journal heatmap.

- Show published-post totals, yearly posts, topics, and recent articles from varunyadav.com on the Now page.

- Filter homepage notes by popular topics without leaving the page.
- Show published dates alongside compact orange topic labels on homepage notes.

- Search articles by title or tag, including queries with multiple words, directly from the mobile header.

### Changed

- Group Now-page stats, projects, writing, and journal updates into responsive bento panels for easier scanning.

- Broaden the Now page with yearly writing and journal counts, recent notes, and a compact project list.

- Refine mobile browsing with a personal TIL identity, bottom navigation, compact titles and topic labels, a topic index, and wider article reading space.

- Use native React transitions for article-title morphs, directional article navigation, and section fades, with reduced-motion support.
- Send only the article summaries needed by homepage and tag listings to reduce page data.
- Update all direct packages to their latest stable releases and apply compatible dependency security fixes.
- Upgrade to Next.js 16.4 for its build and production bundle improvements while preserving static export.

### Fixed

- Upgrade Next.js from 16.4.3 to 16.5.0 to pick up upstream security fixes.

- Keep the Now-page blog stats visible with a dated snapshot when the blog cannot be reached during deployment, and retry temporary request failures.

- Keep article titles crisp during list-to-post transitions instead of scaling and blurring overlapping text snapshots.
- Prevent outgoing pages from reappearing during Home and Tags transitions, and use a short section fade without blur.
- Keep search keyboard focus inside the dialog as results change, support Escape and a visible Close button, and prevent background scrolling.
- Restore globe rotation, keep its speed consistent across refresh rates, and pause rendering when offscreen, in a hidden tab, or when reduced motion is requested.
