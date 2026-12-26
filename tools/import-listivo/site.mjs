import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

/** Few at a time: somebody else pays for that server. */
const AT_ONCE = 4;

/** What a site shows to everybody. */
export class Site {
  constructor(address, cache) {
    this.address = address;
    this.cache = cache;
    mkdirSync(cache, { recursive: true });
  }

  /** Every entry of one kind, from the public API. */
  async all(kind, query = '') {
    const found = [];
    for (let page = 1; ; page++) {
      const some = JSON.parse(
        await this.page(
          `/wp-json/wp/v2/${kind}?per_page=100&page=${page}&${query}`,
        ),
      );
      found.push(...some);
      if (some.length < 100) return found;
    }
  }

  async page(path) {
    const address = new URL(path, this.address).href;
    const name = createHash('sha1').update(address).digest('hex');
    const file = join(this.cache, name);
    if (existsSync(file)) return readFileSync(file, 'utf8');
    const response = await ask(address);
    const text = await response.text();
    save(file, text);
    return text;
  }

  /** By address. */
  async pages(addresses) {
    const found = new Map();
    await eachOf(addresses, async (one) =>
      found.set(one, await this.page(one)),
    );
    return found;
  }

  /**
   * @param files where each one is there, in the order to try, by its name here
   * @returns the names of those that couldn't be had
   */
  async download(files, folder) {
    const missing = [];
    let done = 0;
    await eachOf([...files], async ([name, addresses]) => {
      const file = join(folder, name);
      if (existsSync(file) && statSync(file).size) return;
      for (const address of addresses) {
        try {
          const response = await ask(address);
          save(file, Buffer.from(await response.arrayBuffer()));
          if (++done % 200 === 0) console.log(`${done} files`);
          return;
        } catch {
          // The next size, then.
        }
      }
      missing.push(name);
    });
    return missing;
  }
}

async function ask(address) {
  const response = await fetch(address, {
    signal: AbortSignal.timeout(60_000),
    headers: { 'User-Agent': 'Mozilla/5.0 (import-listivo)' },
  });
  if (!response.ok) throw new Error(`${response.status} for ${address}`);
  return response;
}

/** Whole or not at all, also when somebody stops it. */
function save(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(`${file}.part`, content);
  renameSync(`${file}.part`, file);
}

async function eachOf(items, work) {
  const waiting = [...items];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      while (waiting.length) await work(waiting.shift());
    }),
  );
}
