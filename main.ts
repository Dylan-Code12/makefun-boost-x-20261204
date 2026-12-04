// Entry program for the make.fun "Boost X daily" bounty, 4 December 2026 (Node 22,
// standard library only). It reads POSTS.json from the repository root, validates
// it (1-4 posts, all from @dylanvu18, well-formed X status links, no duplicates),
// copies it to the output directory and verifies the copy byte-for-byte. It prints
// nothing on success and exits 0. No network, no clock, deterministic: the two runs
// the grader does write the same bytes.
//
// The posts themselves are the entry: four quotes of my own on X, each quoting a
// different one of make.fun's newest posts on @makefunai, each carrying make.fun
// and/or @makefunai plus the play code in its own words. The house reads POSTS.json
// from the repository and the posts' counts from X. Nothing this program writes
// is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const HANDLE = 'dylanvu18';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// A post address as X shows it: https://x.com/<handle>/status/<digits>, or the
// same on twitter.com (www. or mobile. before either, or /i/web/status/<id>).
const STATUS_RE =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/(?:i\/web\/)?status\/(\d+)(?:[?#].*)?$/;

const postsPath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object of the form {"posts": [...]}');
}
const posts = (data as { posts: unknown[] }).posts;

if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, not ${posts.length}`);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') {
    fail('every item in POSTS.json "posts" must be a string address');
  }
  const match = STATUS_RE.exec(post);
  if (match === null) {
    fail(`not a well-formed X status link: ${post}`);
  }
  if (match[1] !== HANDLE) {
    fail(`post is not from @${HANDLE}: ${post}`);
  }
  const id = match[2]!;
  if (seen.has(id)) {
    fail(`post named twice: ${post}`);
  }
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  copyFileSync(postsPath, outPath);
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

let copied: Buffer;
try {
  copied = readFileSync(outPath);
} catch (err) {
  fail(`copied POSTS.json could not be read back: ${(err as Error).message}`);
}
if (!copied.equals(Buffer.from(raw!, 'utf8'))) {
  fail('copied POSTS.json differs from the repository copy');
}
