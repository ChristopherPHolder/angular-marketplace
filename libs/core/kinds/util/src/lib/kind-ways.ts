import { Kind } from './kind';
import {
  choiceFields,
  dateField,
  editableFields,
  isComparable,
  numberFields,
  pictureField,
  placeField,
  spotField,
} from './kind-fields';

/** One way of looking at things. */
export interface KindWay {
  readonly name: string;
  readonly label: string;
}

/** The ways to look at several of them, where their fields make them sensible. */
export function waysToSeeMany(kind: Kind): readonly KindWay[] {
  const comparable = kind.fields.filter(isComparable).length;
  const date = dateField(kind);
  const spot = spotField(kind);
  return offered([
    ['board', 'Board', kind.statuses],
    ['month', 'Month', date],
    ['timeline', 'Timeline', date],
    ['plot', 'Map', spot],
    ['places', 'Places', placeField(kind) && !spot],
    ['comparison', 'Compare', comparable >= 3],
    ['breakdown', 'Breakdown', kind.statuses ?? choiceFields(kind)[0]],
    ['figures', 'Figures', numberFields(kind).length >= 2],
    ['wall', 'Pictures', pictureField(kind)],
    ['list-sheet', 'Print list', comparable >= 2],
    ['bulk', 'Many at once', true],
  ]);
}

/** The ways to look at one of them. */
export function waysToSeeOne(kind: Kind): readonly KindWay[] {
  return offered([
    ['detail-panel', 'Details', kind.fields.filter(isComparable).length >= 2],
    ['print-sheet', 'Print', true],
    ['quick-edit', 'Quick edit', editableFields(kind).length >= 2],
    ['activity', 'Activity', dateField(kind)],
    ['flow', 'Progress', kind.statuses],
  ]);
}

const offered = (
  ways: readonly (readonly [
    name: string,
    label: string,
    isSensible: unknown,
  ])[],
): readonly KindWay[] =>
  ways
    .filter(([, , isSensible]) => isSensible)
    .map(([name, label]) => ({ name, label }));
