import {
  SettingDocument,
  Subjects,
} from '@marketplace/core/configuration/util';

export interface OperatorGroup {
  readonly id: string;
  readonly label: string;
  readonly members: readonly string[];
  readonly values: Subjects;
}

/** Everything a market has set, as `GET personal/operator` answers. */
export interface Overview {
  readonly market: Subjects;
  readonly groups: readonly OperatorGroup[];
  readonly people: readonly {
    readonly id: string;
    readonly values: Subjects;
  }[];
}

/** A change of one subject. Without values it is taken back. */
export interface LayerChange {
  readonly subject: string;
  readonly values: SettingDocument | undefined;
}

/** `Trade buyers` → `trade-buyers` */
export const idFor = (label: string): string =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

/** One name per line, or with commas between them. */
export const namesFrom = (text: string): readonly string[] => [
  ...new Set(
    text
      .split(/[\n,]/)
      .map((name) => name.trim())
      .filter(Boolean),
  ),
];

/** The widgets switched off in `features`, one per line. */
export const switchedOff = (features: SettingDocument = {}): string =>
  Object.entries(features)
    .filter(([, isOn]) => isOn === false)
    .map(([name]) => name)
    .join('\n');

/** An object of settings, or `undefined` when the text isn't one. */
export function settingsIn(text: string): SettingDocument | undefined {
  try {
    const read: unknown = JSON.parse(text);
    return typeof read === 'object' && read !== null && !Array.isArray(read)
      ? (read as SettingDocument)
      : undefined;
  } catch {
    return undefined;
  }
}
