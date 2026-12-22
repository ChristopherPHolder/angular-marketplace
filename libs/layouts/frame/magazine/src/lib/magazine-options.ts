import { Options } from '@marketplace/core/configuration/util';

const MASTHEADS = ['centered', 'start'] as const;
const RULES_CHOICES = ['thick', 'thin', 'none'] as const;

export interface MagazineOptions {
  readonly masthead: (typeof MASTHEADS)[number];
  readonly rules: (typeof RULES_CHOICES)[number];
  readonly asideTitle: string;
}

export const MAGAZINE_DEFAULTS: MagazineOptions = {
  masthead: 'centered',
  rules: 'thick',
  asideTitle: 'In this issue',
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readMagazineOptions({
  masthead,
  rules,
  asideTitle,
}: Options): MagazineOptions {
  return {
    masthead:
      MASTHEADS.find((known) => known === masthead) ??
      MAGAZINE_DEFAULTS.masthead,
    rules:
      RULES_CHOICES.find((known) => known === rules) ?? MAGAZINE_DEFAULTS.rules,
    asideTitle:
      typeof asideTitle === 'string' && asideTitle.trim()
        ? asideTitle
        : MAGAZINE_DEFAULTS.asideTitle,
  };
}
