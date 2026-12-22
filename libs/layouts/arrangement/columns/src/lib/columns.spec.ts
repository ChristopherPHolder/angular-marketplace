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
import { ColumnsDesktop } from './columns-desktop/columns-desktop';
import { readColumnsOptions } from './columns-options';
import { ColumnsPhone } from './columns-phone/columns-phone';
import { ColumnsSettings } from './columns-settings/columns-settings';
import { ColumnsSkeleton } from './columns-skeleton/columns-skeleton';

describe('Columns', () => {
  it('gives the wider column twice the room on a desktop', async () => {
    mountColumns(ColumnsDesktop, ['story', 'picture'], { split: 'last' });

    await expect
      .poll(() => getStyle('--tracks'))
      .toBe('minmax(0, 1fr) minmax(0, 2fr)');
  });

  it('starts with the last widget on a phone when the market says so', async () => {
    mountColumns(ColumnsPhone, ['story', 'facts', 'picture'], {
      lastFirstOnPhone: true,
    });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About picture', 'About story', 'About facts']);
  });

  it('keeps the order on a desktop, where all columns are in view', async () => {
    mountColumns(ColumnsDesktop, ['story', 'picture'], {
      lastFirstOnPhone: true,
    });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About story', 'About picture']);
  });

  it('replaces settings it cannot use', () => {
    expect(readColumnsOptions({ columns: 40, split: 3, gap: 'none' })).toEqual({
      columns: 4,
      split: 'equal',
      gap: 'none',
      dividers: false,
      lastFirstOnPhone: false,
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ split: 'first' });

    await userEvent.click(
      await screen.findByLabelText('Lines between columns'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      split: 'first',
      dividers: true,
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(ColumnsSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getStyle(name: string) {
    const layout = screen.getByText('About story').closest('[style]');
    return (layout as HTMLElement | null)?.style.getPropertyValue(name);
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountColumns(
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
