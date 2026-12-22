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
import { BentoDesktop } from './bento-desktop/bento-desktop';
import { readBentoOptions } from './bento-options';
import { BentoPhone } from './bento-phone/bento-phone';
import { BentoSettings } from './bento-settings/bento-settings';
import { BentoSkeleton } from './bento-skeleton/bento-skeleton';
import { bentoTiles } from './bento-tiles';

describe('Bento', () => {
  it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 13])(
    'fills whole rows of four with %i widgets',
    (count) => {
      const tiles = bentoTiles(count);

      const cells = tiles.reduce(
        (sum, tile) => sum + tile.columns * tile.rows,
        0,
      );
      expect(tiles).toHaveLength(count);
      expect(cells % 4).toBe(0);
    },
  );

  it('makes the first widget the largest on a desktop', async () => {
    mountBento(BentoDesktop, ['sale', 'new', 'shoes', 'bags']);

    await expect.poll(() => getSize('sale')).toBe('2x2');
    expect(getSize('new')).toBe('2x1');
    expect(getSize('bags')).toBe('1x1');
  });

  it('shows all widgets in order on a phone', async () => {
    mountBento(BentoPhone, ['sale', 'new', 'shoes']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About sale', 'About new', 'About shoes']);
  });

  it('replaces settings it cannot use', () => {
    expect(readBentoOptions({ lead: 'middle', rowHeight: 9999 })).toEqual({
      gap: 'medium',
      lead: 'start',
      rowHeight: 480,
      framed: true,
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ rowHeight: 200 });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the largest tile'),
      'End',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      rowHeight: 200,
      lead: 'end',
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(BentoSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getSize(label: string) {
    const style = screen.getByText(`About ${label}`).parentElement?.style;
    return `${style?.getPropertyValue('--columns')}x${style?.getPropertyValue('--rows')}`;
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountBento(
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
    TestBed.createComponent(BentoSettings, {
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
