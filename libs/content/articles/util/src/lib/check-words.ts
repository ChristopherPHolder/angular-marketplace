import {
  ContentBlock,
  countWords,
  isEmptyBlock,
  textOf,
  toPlainText,
  wordsOfBlock,
} from '@marketplace/core/editor/util';
import { ArticleWords } from '@marketplace/entities/article/model';
import { ArticleIssue } from './article-issue';

const LONGEST_TITLE = 80;
const LONGEST_PARAGRAPH = 110;
/** So many words in one go, and people look for a place to stop. */
const WITHOUT_HEADING = 350;
/** What people leave behind for later. */
const UNFINISHED = /\b(todo|tbd|xxx+|lorem ipsum|fixme)\b/i;
/** The same word twice. Some languages do that on purpose with short ones. */
const TWICE = /(?<![\p{L}-])(\p{L}{3,})\s+\1(?![\p{L}-])/iu;

/** What is unclear, unfinished or hard to read. */
export function checkWords({
  title,
  summary,
  body,
}: ArticleWords): readonly ArticleIssue[] {
  const issues: ArticleIssue[] = [];
  if (!title.trim()) {
    issues.push(must('title', 'It needs a title'));
  } else if (title.length > LONGEST_TITLE) {
    issues.push(
      should('title', 'The title is long. Cards and search engines cut it off'),
    );
  }
  if (!summary.trim()) {
    issues.push(should('summary', 'Without a summary, cards stay empty'));
  }
  if (!body.some((block) => !isEmptyBlock(block))) {
    issues.push(must('body', 'There is nothing in it yet'));
    return issues;
  }
  return [
    ...issues,
    ...body.flatMap(checkBlock),
    ...checkHeadings(body),
    ...checkStretches(body),
  ];
}

function checkBlock(block: ContentBlock): readonly ArticleIssue[] {
  if (isEmptyBlock(block)) {
    return [should('empty', 'This block is empty. Nobody sees it', block)];
  }
  const issues: ArticleIssue[] = [];
  const words = wordsOfBlock(block);
  const [unfinished] = UNFINISHED.exec(words) ?? [];
  if (unfinished) {
    issues.push(
      must('unfinished', 'Somebody wrote “{word}” here for later', block, {
        word: unfinished,
      }),
    );
  }
  const [, twice] = TWICE.exec(words) ?? [];
  if (twice) {
    issues.push(
      should('twice', '“{word}” stands here twice', block, { word: twice }),
    );
  }
  if (block.kind === 'text') {
    const longest = Math.max(
      ...block.text.lines.map((line) => countWords(textOf(line))),
    );
    if (longest > LONGEST_PARAGRAPH) {
      issues.push(
        should('long', 'One paragraph with {count} words. Split it', block, {
          count: longest,
        }),
      );
    }
  }
  if (block.kind === 'table' && block.rows[0]?.some((name) => !name.trim())) {
    issues.push(should('table', 'A column of this table has no name', block));
  }
  return issues;
}

/** People who can't see a page jump from heading to heading. */
function checkHeadings(body: readonly ContentBlock[]): readonly ArticleIssue[] {
  const headings = body.filter((block) => block.kind === 'heading');
  const first = headings.find(({ level }) => level === 2);
  return headings
    .filter(
      (one) =>
        one.level === 3 && (!first || body.indexOf(one) < body.indexOf(first)),
    )
    .map((one) =>
      should('level', 'A small heading needs a large one above it', one),
    );
}

/** Long stretches of text with no heading in between. */
function checkStretches(
  body: readonly ContentBlock[],
): readonly ArticleIssue[] {
  const issues: ArticleIssue[] = [];
  let words = 0;
  let start: ContentBlock | undefined;
  for (const block of body) {
    if (block.kind === 'heading') {
      words = 0;
      start = undefined;
      continue;
    }
    if (block.kind !== 'text') continue;
    start ??= block;
    const before = words;
    words += countWords(toPlainText(block.text));
    if (words > WITHOUT_HEADING && before <= WITHOUT_HEADING) {
      issues.push(
        should('stretch', 'A long text without a heading in it', start),
      );
    }
  }
  return issues;
}

const issue =
  (weight: ArticleIssue['weight']) =>
  (
    name: string,
    message: string,
    block?: ContentBlock,
    values?: ArticleIssue['values'],
  ): ArticleIssue => ({
    id: block ? `${name}:${block.id}` : name,
    weight,
    about: 'words',
    message,
    ...(block && { block: block.id }),
    ...(values && { values }),
  });
const must = issue('must');
const should = issue('should');
