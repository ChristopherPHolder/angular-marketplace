import type { SearchAnswer, SearchQuestion } from './questions';
import type { SearchRecord } from './search-record';

/** Searches the way the real one does, only without its patience for typing mistakes. */
export function answerTo(
  question: SearchQuestion,
  records: readonly SearchRecord[],
): SearchAnswer {
  const {
    query,
    facetFilters,
    numericFilters,
    sort,
    page,
    hitsPerPage,
    facets,
  } = question;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = records.filter((record) => {
    const text = record.text.toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      facetFilters.every((group) =>
        group.some((filter) => hasWord(record, filter)),
      ) &&
      numericFilters.every((filter) => isWithin(record, filter))
    );
  });
  const start = page * hitsPerPage;
  return {
    hits: sorted(found, sort)
      .slice(start, start + hitsPerPage)
      .map(({ objectId }) => ({ objectId })),
    nbHits: found.length,
    facets: Object.fromEntries(
      facets.map((name) => [name, countWords(name, found)]),
    ),
  };
}

/** `frame:Steel`, or `sold:-true` for everything else. */
function hasWord({ words }: SearchRecord, filter: string): boolean {
  const [, name = '', not = '', word = ''] =
    /^([^:]+):(-?)(.*)$/.exec(filter) ?? [];
  return (words[name] ?? []).includes(word) !== Boolean(not);
}

/** `price>=100` or `price<=600`. What has no price is in neither. */
function isWithin({ numbers }: SearchRecord, filter: string): boolean {
  const [, name = '', side, limit] = /^(.+)(>=|<=)(.+)$/.exec(filter) ?? [];
  const number = numbers[name];
  if (number === undefined) return false;
  return side === '>=' ? number >= Number(limit) : number <= Number(limit);
}

function sorted(
  records: readonly SearchRecord[],
  sort: string | null,
): readonly SearchRecord[] {
  if (!sort) return records;
  const [name, direction] = sort.split(':');
  const sign = direction === 'desc' ? -1 : 1;
  return records.toSorted((one, other) => {
    const [first, second] = [one.numbers[name], other.numbers[name]];
    if (first !== undefined && second !== undefined)
      return sign * (first - second);
    return (
      sign *
      (one.words[name]?.[0] ?? '').localeCompare(other.words[name]?.[0] ?? '')
    );
  });
}

function countWords(
  name: string,
  records: readonly SearchRecord[],
): Readonly<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const word of records.flatMap(({ words }) => words[name] ?? []))
    counts[word] = (counts[word] ?? 0) + 1;
  return counts;
}
