#!/usr/bin/env node
/**
 * Verify YouTube video IDs against the provider itself.
 *
 * A lesson that embeds a video which no longer exists is a dead panel on the page,
 * and a lesson that embeds one which never existed is worse: it is a claim about a
 * source that cannot be checked. The only trustworthy answer comes from the
 * provider, so every ID is resolved through YouTube's oEmbed endpoint, and the raw
 * answer is kept as evidence in artifacts/pedagogy/video-metadata.jsonl.
 *
 * Usage:
 *   node scripts/verify-videos.mjs <id> [<id> ...]
 *   node scripts/verify-videos.mjs --ids-from file.txt
 *
 * Exit code is 1 when any ID fails, so it can gate a publish.
 */
import {appendFileSync, existsSync, mkdirSync, readFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';

const EVIDENCE = resolve('artifacts/pedagogy/video-metadata.jsonl');
const ID = /^[A-Za-z0-9_-]{11}$/;

function idsFromArgs(argv) {
  const ids = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--ids-from') {
      const file = argv[i + 1];
      if (!file) throw new Error('--ids-from needs a file');
      ids.push(...readFileSync(file, 'utf8').split(/\s+/).filter(Boolean));
      i += 1;
    } else {
      ids.push(argv[i]);
    }
  }
  return [...new Set(ids)];
}

async function verify(id) {
  if (!ID.test(id)) return {id, ok: false, reason: 'not a valid 11 character video ID'};
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {headers: {'user-agent': 'Mozilla/5.0 (compatible; ProfessorCitachka video check)'}});
      const body = await response.text();
      if (response.status !== 200) return {id, ok: false, reason: `provider answered ${response.status}`, status: response.status, body};
      const data = JSON.parse(body);
      return {id, ok: true, status: 200, title: data.title, creator: data.author_name, body};
    } catch (error) {
      if (attempt === 3) return {id, ok: false, reason: `could not reach provider: ${error.message}`};
      await new Promise((done) => setTimeout(done, 800 * attempt));
    }
  }
  return {id, ok: false, reason: 'unreachable'};
}

const ids = idsFromArgs(process.argv.slice(2));
if (!ids.length) {
  console.error('Give at least one video ID, or --ids-from <file>.');
  process.exit(2);
}

const results = await Promise.all(ids.map(verify));

if (results.some((result) => result.ok)) {
  mkdirSync(dirname(EVIDENCE), {recursive: true});
  let seen = new Set();
  if (existsSync(EVIDENCE)) {
    seen = new Set(readFileSync(EVIDENCE, 'utf8').split('\n').filter(Boolean).map((line) => {
      try { return JSON.parse(line).id; } catch { return null; }
    }).filter(Boolean));
  }
  const fresh = results.filter((result) => result.ok && !seen.has(result.id));
  if (fresh.length) {
    appendFileSync(EVIDENCE, fresh.map((result) => JSON.stringify({id: result.id, status: result.status, data: result.body})).join('\n') + '\n');
  }
  if (fresh.length) console.log(`recorded evidence for ${fresh.length} new video(s) in ${EVIDENCE}`);
}

for (const result of results) {
  if (result.ok) console.log(`OK    ${result.id}  ${result.title}  ||  ${result.creator}`);
  else console.log(`FAIL  ${result.id}  ${result.reason}`);
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length} verified, ${failed.length} failed`);
process.exit(failed.length ? 1 : 0);
