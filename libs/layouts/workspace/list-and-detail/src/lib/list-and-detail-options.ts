import { Options } from '@marketplace/core/configuration/util';

const LIST_WIDTH_CHOICES = ['narrow', 'medium', 'wide'] as const;

export interface ListAndDetailOptions {
  readonly listWidth: (typeof LIST_WIDTH_CHOICES)[number];
  readonly showMenu: boolean;
}

export const DEFAULTS: ListAndDetailOptions = {
  listWidth: 'medium',
  showMenu: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  listWidth,
  showMenu,
}: Options): ListAndDetailOptions {
  return {
    listWidth:
      LIST_WIDTH_CHOICES.find((known) => known === listWidth) ??
      DEFAULTS.listWidth,
    showMenu: typeof showMenu === 'boolean' ? showMenu : DEFAULTS.showMenu,
  };
}
