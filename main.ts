// Entry program for the make.fun boost-x-daily-20261208-2000 bounty.
//
// What this bounty actually scores is the X posts themselves: four quote
// posts from @menjadibaik12, each answering a different @makefunai post from
// the pool (every @makefunai post from floor post 2129903139817922825 on),
// each carrying a make.fun link, an @makefunai tag and one of this bounty's
// play codes, with the same account liking each answered @makefunai post.
// The house reads the posts and their reposts, quotes and likes from X.
//
// This program's only job is to hand the house the list: it reads POSTS.json
// next to itself and writes those exact bytes to the output directory, then
// exits 0. Node 22 standard library only, no network, no clock, no reads
// outside the repository, so two runs write identical bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(BOT_DIR, 'POSTS.json');
const outPath = join(OUTPUT_DIR, 'POSTS.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

let posts: unknown;
try {
  posts = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${postsPath}: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof posts !== 'object' ||
  posts === null ||
  !Array.isArray((posts as { posts?: unknown }).posts) ||
  ((posts as { posts: unknown[] }).posts.length < 1) ||
  ((posts as { posts: unknown[] }).posts.length > 4) ||
  !((posts as { posts: unknown[] }).posts.every(
    (u) => typeof u === 'string' && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(u),
  ))
) {
  console.error('POSTS.json must hold {"posts": [...]} with 1 to 4 https://x.com/<handle>/status/<id> URLs.');
  process.exit(1);
}

writeFileSync(outPath, JSON.stringify(posts, null, 2) + '\n', 'utf8');
