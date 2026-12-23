/** Short ways to say what the widgets of the companies' and the staff's areas show. */
import { slug } from '../../../../names.mjs';
import { calculator } from '../../../families/choosing.mjs';
import {
  countdown,
  meter,
  tally,
  worklist,
} from '../../../families/company-work.mjs';
import {
  checklist,
  explainer,
  records,
  steps,
} from '../../../families/reading.mjs';
import { notice } from '../../../families/telling.mjs';

/** `{ 'domain': [[widget as planned, make]] }` → `{ 'domain/widget': make }` */
export const byDomain = (domains) =>
  Object.fromEntries(
    Object.entries(domains).flatMap(([domain, widgets]) =>
      Object.entries(widgets).map(([widget, make]) => [
        `${domain}/${slug(widget)}`,
        make,
      ]),
    ),
  );

/** A list of the ones that matter. */
export const list = (entity, title, doc, empty, more = {}) =>
  worklist({ entity, title, doc, empty, ...more });

/** What they come to, group by group: counted, or with `sum` added up. */
export const groups = (entity, title, doc, empty, [by, part, value], sum) =>
  tally({
    entity,
    title,
    doc,
    empty,
    by: [by],
    part,
    value,
    ...(sum && { sum: [sum] }),
  });

/** How far something is. */
export const far = (entity, title, doc, empty, [reached, open], more = {}) =>
  meter({ entity, title, doc, empty, reached, open, ...more });

/** The time until the next one. */
export const until = (entity, title, doc, empty, when, linkLabel, status) =>
  countdown({
    entity,
    title,
    doc,
    empty,
    when: [when],
    linkLabel,
    ...(status && { status: [status] }),
  });

export const howTo = (title, doc, rows) => steps({ title, doc, rows });
export const reading = (title, doc, rows) => explainer({ title, doc, rows });
export const toDo = (title, doc, rows) =>
  checklist({ title, doc, rows, ticks: true });
export const table = (title, doc, columns, rows) =>
  records({ title, doc, columns, rows });
export const worked = (title, doc, fields, results, body, more = {}) =>
  calculator({ title, doc, fields, results, body, ...more });
export const heads = (title, doc, text, link, path, more = {}) =>
  notice({ title, doc, text, link: { label: link, path }, ...more });
