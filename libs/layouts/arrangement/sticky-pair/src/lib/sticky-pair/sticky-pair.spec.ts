import {
  Component,
  TemplateRef,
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
import { StickyPair } from './sticky-pair';
import { readStickyPairOptions } from '../sticky-pair-options';
import { StickyPairSettings } from '../sticky-pair-settings/sticky-pair-settings';

describe(StickyPair, () => {
  it('lets people unpin what is in the way', async () => {
    mountStickyPair(['photo', 'story']);
    const pin = await screen.findByRole('button', {
      name: 'Keep photo in view',
    });
    expect(pin.getAttribute('aria-pressed')).toBe('true');

    await userEvent.click(pin);

    await expect.poll(() => pin.getAttribute('aria-pressed')).toBe('false');
  });

  it('keeps the last widget last, with its share of the width', async () => {
    mountStickyPair(['story', 'facts', 'photo'], { sticky: 'last', share: 35 });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About story', 'About facts', 'About photo']);
    expect(
      screen.getByRole('button', { name: 'Keep photo in view' }),
    ).toBeTruthy();
    const pair = screen.getByText('About photo').closest('.pair');
    expect((pair as HTMLElement).style.getPropertyValue('--tracks')).toBe(
      'minmax(0, 65fr) minmax(0, 35fr)',
    );
  });

  it('replaces options it cannot use', () => {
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

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountStickyPair(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [StickyPair],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-sticky-pair [items]="items()" [options]="options()" />
  `,
})
class Page {
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `item-${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
