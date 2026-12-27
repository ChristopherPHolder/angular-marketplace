import { Effect, FileSystem } from 'effect';

/** Where the files of a market are, as `MARKETS_DIR` says it elsewhere. */
export const MARKETS_FOLDER = 'markets';

/** Their texts. The pictures are static assets, see `vite.cloudflare.config.mts`. */
const texts = new Map(
  Object.entries(
    import.meta.glob<string>(
      '../../../../markets/mexico-marino{.json,/*.json}',
      { query: '?raw', import: 'default', eager: true },
    ),
  ).map(([file, text]) => [file.replace(/^(\.\.\/)+/, ''), text]),
);

const inFolder = (folder: string) => [
  ...new Set(
    [...texts.keys()]
      .filter((file) => file.startsWith(`${folder}/`))
      .map((file) => file.slice(folder.length + 1).split('/')[0]),
  ),
];

/** A Worker has no disk, so the markets from files are built into it. */
export const marketFiles = FileSystem.layerNoop({
  exists: (path) =>
    Effect.succeed(texts.has(path) || inFolder(path).length > 0),
  readDirectory: (path) => Effect.succeed(inFolder(path)),
  // Whoever reads one has seen it in the folder.
  readFileString: (path) => Effect.succeed(texts.get(path) ?? ''),
});
