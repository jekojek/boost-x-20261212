// Boost X entry validator: reads POSTS.json, checks 1-4 distinct X post URLs
// from one handle, then copies it byte-for-byte to the output directory.
// The house reads POSTS.json from the repository; nothing written here is scored.
// Revised after a local run: reject non-string entries explicitly so a malformed
// POSTS.json fails with a clear message instead of a pattern-match crash.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');
const data = JSON.parse(readFileSync(source, 'utf8'));
const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts');
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set();
const ids = new Set();
for (const post of posts) {
  if (typeof post !== 'string') {
    console.error('every post must be a string address');
    process.exit(1);
  }
  const match = pattern.exec(post);
  if (!match) {
    console.error(`not an X post address: ${post}`);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
  ids.add(match[2]);
}
if (handles.size !== 1 || ids.size !== posts.length) {
  console.error('posts must be distinct and from one account');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`validated ${posts.length} posts from @${[...handles][0]}`);
