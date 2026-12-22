import {
  DOCUMENT,
  ElementRef,
  Renderer2,
  Signal,
  computed,
  inject,
} from '@angular/core';
import { pageList } from './page-key';
import { Contribution } from './page-state';
import { contributeToPage, readFromPage } from './share';

/** Something people still have to do before they can go on. */
export interface OpenStep {
  /** In English, such as `Choose a size`. Whoever shows it puts it through `text`. */
  readonly text: string;
}

/** What is still to do on this page. Use `stillOpen()` and `injectStillOpen()`. */
export const STILL_OPEN = pageList<OpenStep>('still-open');

const MARK = 'data-still-open';
const FOCUSABLE =
  ':is(input, select, textarea, button):not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

/**
 * For a widget people can't skip: `stillOpen('size', () => size() ? undefined :
 * 'Choose a size')`. The button that needs it says that sentence and leads here,
 * instead of being grey. Nobody waits for a widget that isn't on the page.
 */
export function stillOpen(key: string, text: () => string | undefined): void {
  contributeToPage(STILL_OPEN, key, () => {
    const open = text();
    return open === undefined ? undefined : { text: open };
  });
  // An attribute, so it is also found before the widget is hydrated.
  const element = inject(ElementRef, { optional: true })?.nativeElement;
  if (element) inject(Renderer2).setAttribute(element, MARK, key);
}

export interface StillOpen {
  readonly all: Signal<readonly Contribution<OpenStep>[]>;
  readonly first: Signal<Contribution<OpenStep> | undefined>;
  /** Brings people to where they can do it. */
  readonly show: (step: Contribution<OpenStep>) => void;
}

/** For whatever can only go on when nothing is open any more. */
export function injectStillOpen(): StillOpen {
  const document = inject(DOCUMENT);
  const all = readFromPage(STILL_OPEN);
  return {
    all,
    first: computed(() => all().at(0)),
    show: ({ key }) => {
      const widgets = [
        ...document.querySelectorAll<HTMLElement>(`[${MARK}]`),
      ].filter((widget) => widget.getAttribute(MARK) === key);
      // The same can be there once for phones and once for desktops.
      const widget =
        widgets.find((one) => one.checkVisibility?.() ?? true) ?? widgets.at(0);
      widget?.scrollIntoView?.({ block: 'center' });
      const field = widget?.querySelector<HTMLElement>(FOCUSABLE);
      const heading = widget?.querySelector<HTMLElement>('h2, h3');
      if (!field) heading?.setAttribute('tabindex', '-1');
      (field ?? heading)?.focus({ preventScroll: true });
    },
  };
}
