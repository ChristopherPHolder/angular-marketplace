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
import { EvenGrid } from './even-grid';
import { readEvenGridOptions } from '../even-grid-options';
import { EvenGridSettings } from '../even-grid-settings/even-grid-settings';

describe(EvenGrid, () => {
  it('shows all widgets in order, each once', async () => {
    mountEvenGrid(['shoes', 'bags', 'hats']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About shoes', 'About bags', 'About hats']);
  });

  it('hands what the market chose to CSS', async () => {
    mountEvenGrid(['shoes'], {
      minWidth: 300,
      maxColumns: 3,
      onPhone: 'swiper',
    });

    await expect.poll(getCells).toMatchObject({
      className: expect.stringContaining('swiper'),
      minWidth: '300px',
      columns: '3',
    });
  });

  it('keeps numbers within what a screen can show', () => {
    expect(
      readEvenGridOptions({ minWidth: 5, maxColumns: 99, onPhone: 'table' }),
    ).toEqual({
      gap: 'medium',
      minWidth: 120,
      maxColumns: 8,
      sameHeight: true,
      onPhone: 'grid',
    });
  });

  it('gives a number that was emptied its default back', async () => {
    const { optionsChange } = mountSettings({ maxColumns: 6 });

    await userEvent.clear(await screen.findByLabelText('Most columns'));
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({ maxColumns: 4 });
  });

  function getCells() {
    const cells = screen
      .getByText('About shoes')
      .closest<HTMLElement>('.cells');
    return {
      className: cells?.className,
      minWidth: cells?.style.getPropertyValue('--min-width'),
      columns: cells?.style.getPropertyValue('--columns'),
    };
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountEvenGrid(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(EvenGridSettings, {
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
  imports: [EvenGrid],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-even-grid [items]="items()" [options]="options()" />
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
