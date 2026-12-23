/**
 * Short ways to say what a widget for people at work shows, so an area fits on a
 * page. Each one is a family with the usual arguments in a fixed order.
 */
import { collection } from '../../../families/collection.mjs';
import {
  countdown,
  meter,
  tally,
  worklist,
} from '../../../families/company-work.mjs';
import { chart, match, ranking } from '../../../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  records,
} from '../../../families/reading.mjs';
import { notice } from '../../../families/telling.mjs';

const lines = (text) => text.split(';').map((line) => line.trim());

/** What waits: `more` says `status`, `by`, `as`, `where`, `with` and `mine`. */
export const list = (entity, title, doc, empty, more = {}) =>
  worklist({
    entity,
    title,
    doc,
    empty,
    as: 'table',
    ...more,
    status: more.status?.split(' '),
    by: more.by?.split(' '),
  });

/** Several of them as cards, lines or a strip. */
export const show = (entity, title, doc, empty, more = {}) =>
  collection({ entity, title, doc, empty, ...more });

/** Those in one status. */
export const only = (entity, title, doc, empty, status, more = {}) =>
  show(entity, title, doc, empty, {
    filters: `status: '${status}'`,
    with: `status: '${status}'`,
    ...more,
  });

/** Group by group: how many, or what `sum` comes to. */
export const groups = (entity, title, doc, empty, by, part, value, sum) =>
  tally({
    entity,
    title,
    doc,
    empty,
    by: by.split(' '),
    part,
    value,
    sum: sum?.split(' '),
  });

/** How many of them are in the status that counts. */
export const share = (entity, title, doc, empty, done, reached, open) =>
  meter({ entity, title, doc, empty, done: [done], reached, open });

/** The time until the next one. */
export const next = (entity, title, doc, empty, when, linkLabel, status) =>
  countdown({
    entity,
    title,
    doc,
    empty,
    when: when.split(' '),
    status: status?.split(' '),
    linkLabel,
  });

export const top = (title, doc, what, measure, rows, adds) =>
  ranking({ title, doc, what, measure, adds, rows: lines(rows) });

export const trend = (title, doc, measure, axis, rows) =>
  chart({ title, doc, measure, axis, rows: lines(rows) });

export const score = (title, doc, rows, verdicts) =>
  match({ title, doc, rows: lines(rows), verdicts });

export const figures = (title, doc, rows) =>
  facts({
    title,
    doc,
    columns: 'name:What|value:Value|note:Note',
    rows: lines(rows),
  });

export const table = (title, doc, columns, rows) =>
  records({ title, doc, columns, rows: lines(rows) });

export const ticks = (title, doc, there, missing, rows) =>
  checklist({ title, doc, there, missing, rows: lines(rows) });

export const read = (title, doc, rows) =>
  explainer({ title, doc, rows: lines(rows) });

export const tell = (title, doc, text, label, path) =>
  notice({ title, doc, text, link: { label, path } });
