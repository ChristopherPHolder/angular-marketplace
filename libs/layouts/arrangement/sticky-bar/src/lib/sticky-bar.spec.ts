import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  Type,
  computed,
  input,
  inputBinding,
  outputBinding,
  viewChildren,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { StickyBarDesktop } from './sticky-bar-desktop/sticky-bar-desktop';
import { readStickyBarOptions } from './sticky-bar-options';
import { StickyBarPhone } from './sticky-bar-phone/sticky-bar-phone';
import { StickyBarSettings } from './sticky-bar-settings/sticky-bar-settings';

describe('Sticky bar', () => {
  it('opens what does not fit on a phone above the bar', async () => {
    mountStickyBar(StickyBarPhone, ['price', 'buy', 'seller'], {
      shownOnPhone: 2,
    });
    const more = await screen.findByRole('button', { name: 'More' });
    expect(getVisibleTexts()).toEqual(['About price', 'About buy']);

    await userEvent.click(more);

    expect(
      await screen.findByRole('button', { name: 'Less', expanded: true }),
    ).toBeTruthy();
    expect(getVisibleTexts()).toContain('About seller');
  });

  it('shows everything in one row on a desktop', async () => {
    mountStickyBar(StickyBarDesktop, ['price', 'buy', 'seller']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About price', 'About buy', 'About seller']);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it.each([StickyBarPhone, StickyBarDesktop])(
    'goes away when someone closes it',
    async (layout) => {
      mountStickyBar(layout, ['price'], { closable: true });

      await userEvent.click(
        await screen.findByRole('button', { name: 'Close' }),
      );

      await expect.poll(getVisibleTexts).toEqual([]);
    },
  );

  it('sticks to the bottom until its own place is in view', async () => {
    const { scrollToPlace } = setUpIntersections();
    mountStickyBar(StickyBarDesktop, ['price']);
    await expect.poll(isStuck).toBe(true);

    scrollToPlace({ intersectionRatio: 1, top: 500 });

    await expect.poll(isStuck).toBe(false);
  });

  it('sticks to the top only after its place has scrolled away', async () => {
    const { scrollToPlace } = setUpIntersections();
    mountStickyBar(StickyBarDesktop, ['price'], { edge: 'top' });
    await expect.poll(isStuck).toBe(false);

    scrollToPlace({ intersectionRatio: 0, top: -300 });

    await expect.poll(isStuck).toBe(true);
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ edge: 'top' });

    await userEvent.click(await screen.findByLabelText('Let people close it'));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      edge: 'top',
      closable: true,
    });
    expect(readStickyBarOptions({ edge: 'left', shownOnPhone: 12 })).toEqual({
      edge: 'bottom',
      closable: false,
      shownOnPhone: 3,
      hideOnScrollDown: false,
    });
  });

  function isStuck() {
    return screen.getByText('About price').closest('.stuck') !== null;
  }

  /** jsdom has no layout, so the test says where the bar's place is. */
  function setUpIntersections() {
    let notify: IntersectionObserverCallback | undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        disconnect = vi.fn();
        constructor(callback: IntersectionObserverCallback) {
          notify = callback;
        }
      },
    );
    onTestFinished(() => void vi.unstubAllGlobals());
    return {
      scrollToPlace: (at: { intersectionRatio: number; top: number }) =>
        notify?.(
          [
            {
              intersectionRatio: at.intersectionRatio,
              boundingClientRect: { top: at.top },
            } as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        ),
    };
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountStickyBar(
    layout: Type<unknown>,
    labels: readonly string[],
    options: Options = {},
  ) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('layout', () => layout),
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(StickyBarSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return { optionsChange };
  }
});

@Component({
  selector: 'layout-page',
  imports: [NgComponentOutlet],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: { items: items(), options: options() }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
