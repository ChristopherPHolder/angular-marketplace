/** Ways to tell the company's story that need designs of their own names. */
import { family } from '../../../families/dress.mjs';
import { explainer, records } from '../../../families/reading.mjs';

/** The records of a company, along a line or as a list by year. */
export const milestones = family((at, say) => {
  const told = records(say)(at);
  const { timeline, table } = told.designs;
  return {
    ...told,
    usual: 'ruler',
    designs: { ruler: timeline, chronicle: table },
    tests: told.tests.map((test) =>
      test
        .replace("design: 'timeline'", "design: 'ruler'")
        .replace("design: 'table'", "design: 'chronicle'"),
    ),
  };
});

/** What greets a visitor: the same few words, set three ways. */
export const opening = family((at, say) => {
  const told = explainer(say)(at);
  const { boxes } = told.designs;
  const list = (styles) => ({
    ...boxes,
    styles: `${boxes.styles}\n${styles}`,
  });
  return {
    ...told,
    usual: 'name in large',
    designs: {
      'name in large': {
        ...list('h3 { font-size: clamp(1.5rem, 6cqi, 3rem); }'),
        doc: 'The words large, one below the other.',
      },
      'picture beside': {
        ...list(
          '@container (width >= 44rem) { ul { grid-template-columns: repeat(3, 1fr); } }',
        ),
        doc: 'Side by side where there is room.',
      },
      'picture behind': {
        ...list(
          'li { background: color-mix(in srgb, var(--color-primary) 12%, transparent); }',
        ),
        doc: 'On a coloured ground.',
      },
    },
    tests: [
      `  it('greets with a heading for each', async () => {
    mount${at.name}();

    expect((await screen.findAllByRole('heading', { level: 3 })).length).toBe(${say.rows.length});
  });`,
    ],
  };
});
