/**
 * The widgets without code of their own. Each area lists them in
 * `libs/<area>/registration/src/lib/presets.ts`, and nobody else has to.
 */
import { globSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));

const byArea = new Map(
  await Promise.all(
    globSync('libs/*/registration/src/lib/presets.ts', { cwd: root }).map(
      async (file) => [
        file.split(/[\\/]/)[1],
        (await import(new URL(`../../${file}`, import.meta.url))).presets,
      ],
    ),
  ),
);

/** By `<domain>/<widget>`: which widget each one is, and with what options. */
export const presetsOf = (area) => byArea.get(area) ?? {};
