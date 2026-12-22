import { Options } from '@marketplace/core/configuration/util';

const LIST_WIDTH_CHOICES = ['narrow', 'medium', 'wide'] as const;

export interface ListAndDetailOptions {
  readonly listWidth: (typeof LIST_WIDTH_CHOICES)[number];
  readonly showMenu: boolean;
}

export const LIST_AND_DETAIL_DEFAULTS: ListAndDetailOptions = {
  listWidth: 'medium',
  showMenu: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readListAndDetailOptions({
  listWidth,
  showMenu,
}: Options): ListAndDetailOptions {
  return {
    listWidth:
      LIST_WIDTH_CHOICES.find((known) => known === listWidth) ??
      LIST_AND_DETAIL_DEFAULTS.listWidth,
    showMenu:
      typeof showMenu === 'boolean'
        ? showMenu
        : LIST_AND_DETAIL_DEFAULTS.showMenu,
  };
}
