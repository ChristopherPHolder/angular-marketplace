import { DestroyRef, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  LayoutKind,
  LayoutSlot,
  SLOT_NAMES,
} from '@marketplace/core/layout/util';
import { HostPart, LayoutHost, LayoutOptions } from './layout-host';

export interface MountOptions {
  readonly options?: LayoutOptions;
  /** What to show in a slot or item. Without it a text: `the {name}`. */
  readonly contents?: Readonly<Record<string, Type<unknown>>>;
  /** What is for one kind of screen: `{ map: 'desktop' }`. */
  readonly only?: Readonly<Record<string, LayoutSlot['only']>>;
  /** Acts like the CSS of the page layout does there, which jsdom can't. */
  readonly screen?: 'phone';
}

/**
 * A frame or page template with something in every slot, or only in some:
 * `mountTemplate(StickySummary, 'details', { filled: ['main'] })`.
 */
export function mountTemplate(
  layout: Type<unknown>,
  kind: Exclude<LayoutKind, 'arrangement'>,
  { filled, ...others }: MountOptions & { filled?: readonly string[] } = {},
): void {
  mount(layout, 'slots', filled ?? SLOT_NAMES[kind], others);
}

/**
 * An arrangement with an item for each name, which is also its label:
 * `mountArrangement(Tabs, ['details', 'reviews'])`.
 */
export function mountArrangement(
  layout: Type<unknown>,
  names: readonly string[],
  others: MountOptions = {},
): void {
  mount(layout, 'items', names, others);
}

/** The names of everything in it, in the order screen readers follow. */
export function readPlaced(): readonly string[] {
  return findTexts().map(nameIn);
}

/** Like `readPlaced`, without what is closed, such as the other tabs. */
export function readVisible(): readonly string[] {
  return findTexts()
    .filter((text) => !text.closest('[hidden]'))
    .map(nameIn);
}

/** All text there is, which is `the main` when nothing else is left behind. */
export function readPage(): string {
  return document.body.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

function mount(
  layout: Type<unknown>,
  fills: 'slots' | 'items',
  names: readonly string[],
  { options = {}, contents = {}, only = {}, screen }: MountOptions,
): void {
  if (screen === 'phone') actLikePhone();
  const parts = names.map(
    (name): HostPart => ({
      name,
      only: only[name],
      component: contents[name],
    }),
  );
  TestBed.createComponent(LayoutHost, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('fills', () => fills),
      inputBinding('parts', () => parts),
      inputBinding('options', () => options),
    ],
  });
}

function actLikePhone(): void {
  const { matchMedia } = window;
  const style = document.createElement('style');
  style.textContent = '.core-only-desktop { display: none !important }';
  document.head.append(style);
  window.matchMedia = (media) =>
    Object.assign(new EventTarget(), {
      media,
      matches: media.includes('width <'),
    }) as MediaQueryList;
  TestBed.inject(DestroyRef).onDestroy(() => {
    style.remove();
    window.matchMedia = matchMedia;
  });
}

function findTexts(): HTMLElement[] {
  return screen.queryAllByText(/^the /);
}

function nameIn({ textContent }: HTMLElement): string {
  return textContent?.trim().slice('the '.length) ?? '';
}
