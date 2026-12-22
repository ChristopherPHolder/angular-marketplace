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
import { Bento } from './bento';
import { readBentoOptions } from '../bento-options';
import { BentoSettings } from '../bento-settings/bento-settings';
import { bentoTiles } from '../bento-tiles';

describe(Bento, () => {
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

  it('makes the first widget the largest', async () => {
    mountBento(['sale', 'new', 'shoes', 'bags']);

    await expect.poll(() => getSize('sale')).toBe('2x2');
    expect(getSize('new')).toBe('2x1');
    expect(getSize('bags')).toBe('1x1');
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

  function getSize(label: string) {
    const style = screen.getByText(`About ${label}`).parentElement?.style;
    return `${style?.getPropertyValue('--columns')}x${style?.getPropertyValue('--rows')}`;
  }

  function mountBento(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [Bento],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-bento [items]="items()" [options]="options()" />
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
