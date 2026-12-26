import { mergeValues } from './merge-configuration';

/** What is set about one subject, such as `display` or `table:orders`. */
export type SettingDocument = Readonly<Record<string, unknown>>;

/** By subject. */
export type Subjects = Readonly<Record<string, SettingDocument>>;

export interface GroupLayer {
  readonly id: string;
  readonly label: string;
  readonly values: Subjects;
}

/**
 * What applies to one person in one market, from the widest to the narrowest:
 * what the market set, what their groups set, and what they chose themselves.
 * Of several groups, a later one wins.
 */
export interface PersonalLayers {
  readonly market: Subjects;
  readonly groups: readonly GroupLayer[];
  readonly person: Subjects;
}

export const NO_LAYERS: PersonalLayers = { market: {}, groups: [], person: {} };

/** `market`, `person`, or the id of a group after `group:`. */
export type LayerName = string;

export interface Resolved {
  readonly values: SettingDocument;
  /** Which layer had the last word, for each value. */
  readonly from: Readonly<Record<string, LayerName>>;
}

export function resolveSubject(
  { market, groups, person }: PersonalLayers,
  subject: string,
): Resolved {
  const layers: readonly (readonly [LayerName, SettingDocument | undefined])[] =
    [
      ['market', market[subject]],
      ...groups.map(
        ({ id, values }) => [`group:${id}`, values[subject]] as const,
      ),
      ['person', person[subject]],
    ];
  let values: SettingDocument = {};
  const from: Record<string, LayerName> = {};
  for (const [name, document] of layers) {
    if (!document) continue;
    values = mergeValues(values, document) as SettingDocument;
    for (const key of Object.keys(document)) from[key] = name;
  }
  return { values, from };
}

/** The subject for what somebody saved, by kind: ids with the newest first. */
export const SAVED = 'saved';

/** What people set for themselves. Prices or what they may do are not theirs. */
const OWN_KINDS = ['display', 'layout', 'saved', 'table', 'widget'];

export function isOwnSubject(subject: string): boolean {
  return OWN_KINDS.includes(subject.split(':')[0]);
}

/** The shape of every subject, also of those only the people running a market set. */
export const SUBJECT_NAME =
  '^(display|prices|features|saved|content:[a-z0-9-]+|layout:[a-z0-9/-]+|table:[a-z0-9/-]+|widget:[a-z0-9/-]+)$';
