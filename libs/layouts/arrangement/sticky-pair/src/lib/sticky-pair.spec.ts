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
import { StickyPairDesktop } from './sticky-pair-desktop/sticky-pair-desktop';
import { readStickyPairOptions } from './sticky-pair-options';
import { StickyPairPhone } from './sticky-pair-phone/sticky-pair-phone';
import { StickyPairSettings } from './sticky-pair-settings/sticky-pair-settings';
import { StickyPairSkeleton } from './sticky-pair-skeleton/sticky-pair-skeleton';

describe('Sticky pair', () => {
  it('lets people unpin what is in the way on a phone', async () => {
    mountStickyPair(StickyPairPhone, ['photo', 'story']);
    const pin = await screen.findByRole('button', {
      name: 'Keep photo in view',
    });
    expect(pin.getAttribute('aria-pressed')).toBe('true');

    await userEvent.click(pin);

    await expect.poll(() => pin.getAttribute('aria-pressed')).toBe('false');
  });

  it('puts the pinned widget at the top of a phone, even if it is the last', async () => {
    mountStickyPair(StickyPairPhone, ['story', 'facts', 'photo'], {
      sticky: 'last',
      pinOnPhone: false,
    });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About photo', 'About story', 'About facts']);
    expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe(
      'false',
    );
  });

  it('keeps the last widget last on a desktop, with its share of the width', async () => {
    mountStickyPair(StickyPairDesktop, ['story', 'facts', 'photo'], {
      sticky: 'last',
      share: 35,
    });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About story', 'About facts', 'About photo']);
    const layout = screen.getByText('About photo').closest('[style]');
    expect((layout as HTMLElement).style.getPropertyValue('--tracks')).toBe(
      'minmax(0, 65fr) minmax(0, 35fr)',
    );
  });

  it('replaces settings it cannot use', () => {
    expect(
      readStickyPairOptions({ sticky: 'both', share: 90, offset: '10px' }),
    ).toEqual({
      gap: 'medium',
      sticky: 'first',
      share: 75,
      offset: 16,
      pinOnPhone: true,
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ share: 40 });

    await userEvent.click(
      await screen.findByLabelText('Start pinned on a phone'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      share: 40,
      pinOnPhone: false,
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(StickyPairSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountStickyPair(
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
    TestBed.createComponent(StickyPairSettings, {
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
