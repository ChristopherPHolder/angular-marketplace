/** A short way to say what the families of company work show, for areas with many widgets. */
import {
  countdown,
  meter,
  tally,
  worklist,
} from '../../../families/company-work.mjs';
import { chart, ranking } from '../../../families/numbers.mjs';
import { notice, spotlight } from '../../../families/telling.mjs';
import { each } from '../../own/company.mjs';

/** Some of them, as rows, cards, a carousel or a table. */
export const list = (entity, title, doc, empty, more) =>
  worklist({ entity, title, doc, empty, ...more });

/** What they come to, group by group. */
export const groups = (entity, title, doc, empty, by, [part, value], more) =>
  tally({ entity, title, doc, empty, by: [by], part, value, ...more });

/** How many of them count, against all of them or a target. */
export const bar = (entity, title, doc, empty, [reached, open], more) =>
  meter({ entity, title, doc, empty, reached, open, ...more });

/** The time until the next one. */
export const until = (entity, title, doc, empty, when, linkLabel, more) =>
  countdown({ entity, title, doc, empty, when: [when], linkLabel, ...more });

/** The one that matters most. */
export const one = (entity, title, doc, empty, linkLabel, sort, status) =>
  spotlight({
    entity,
    title,
    doc,
    empty,
    linkLabel,
    sort,
    ...(status && {
      filters: `status: '${status}'`,
      with: `status: '${status}'`,
    }),
  });

export const note = (title, doc, text, label, path) =>
  notice({ title, doc, text, link: { label, path } });

const numbered =
  (family) =>
  (entity, title, doc, empty, [name, number], [what, measure], examples) =>
    family(
      each({
        entity,
        title,
        doc,
        empty,
        name,
        number,
        what,
        axis: what,
        measure,
        examples,
      }),
    );

/** Who comes first. */
export const top = numbered(ranking);
/** The same numbers as a line. */
export const line = numbered(chart);
