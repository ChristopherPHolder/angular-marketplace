/**
 * Whether a code is among those a seller wrote, however people space them:
 * `06A 115-561 B` is `06a115561b`. `80*` is everything that starts like that.
 * Areas also go from one to another: `10115-10999`.
 */
export function matchesCode(
  written: string,
  asked: string,
  reads: 'codes' | 'areas',
): boolean {
  const code = plain(asked);
  if (!code) return false;
  return written
    .split(/[,;\n]/)
    .some((one) =>
      reads === 'areas' ? isInArea(one, code) : isLike(one, code),
    );
}

function isInArea(area: string, code: string): boolean {
  const ends = area.split(/\s*[-–]\s*/).map(plain);
  if (ends.length !== 2 || !ends[0] || !ends[1]) return isLike(area, code);
  const [from, to] = ends;
  // Where letters follow, as in 1072 AB, areas often only name the digits.
  const asked = /\p{L}/u.test(from + to) ? code : code.replace(/\p{L}.*$/u, '');
  // Only postcodes as long as these ones: 1011 isn't between 10100 and 10200.
  return asked.length === from.length && asked >= from && asked <= to;
}

function isLike(written: string, code: string): boolean {
  const start = written.trim();
  return start.endsWith('*')
    ? plain(start) !== '' && code.startsWith(plain(start))
    : plain(start) === code;
}

const plain = (code: string): string =>
  code.toUpperCase().replace(/[^\p{L}\p{N}]/gu, '');
