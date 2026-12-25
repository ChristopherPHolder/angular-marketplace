/** Who wrote the code of a part: the generator, or somebody by hand. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const libs = fileURLToPath(new URL('../../libs', import.meta.url));

/** The first line of its `index.ts`. Taking that line away makes the code yours. */
export const MARKER =
  '// origin:generated. Without this line the generator leaves the code alone.\n';

/** @returns `new` for a part without code, such as one that is only planned */
export function originOf(path) {
  const index = join(libs, path, 'src/index.ts');
  if (!existsSync(index)) return 'new';
  const code = readFileSync(index, 'utf8');
  if (code.trim() === 'export {};') return 'new';
  return code.startsWith(MARKER) ? 'generated' : 'handwritten';
}
