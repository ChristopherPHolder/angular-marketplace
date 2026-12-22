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
import { Columns } from './columns';
import { readColumnsOptions } from '../columns-options';
import { ColumnsSettings } from '../columns-settings/columns-settings';

describe(Columns, () => {
  it('gives the wider column twice the room', async () => {
    mountColumns(['story', 'picture'], { split: 'last' });

    await expect
      .poll(() => getColumns()?.style.getPropertyValue('--tracks'))
      .toBe('minmax(0, 1fr) minmax(0, 2fr)');
  });

  it('keeps the order of the page when the last is shown on top', async () => {
    mountColumns(['story', 'picture'], { onPhone: 'last-first' });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About story', 'About picture']);
    expect(getColumns()?.classList).toContain('last-first');
  });

  it('replaces settings it cannot use', () => {
    expect(readColumnsOptions({ columns: 40, split: 3, gap: 'none' })).toEqual({
      columns: 4,
      split: 'equal',
      gap: 'none',
      dividers: false,
      onPhone: 'stack',
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ split: 'first' });

    await userEvent.selectOptions(
      await screen.findByLabelText('On a phone'),
      'A row to swipe',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      split: 'first',
      onPhone: 'swiper',
    });
  });

  function getColumns() {
    return screen.getByText('About story').closest<HTMLElement>('.columns');
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountColumns(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ColumnsSettings, {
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
  imports: [Columns],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-columns [items]="items()" [options]="options()" />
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
