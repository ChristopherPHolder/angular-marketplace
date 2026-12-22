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
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { FreeGridDesktop } from './free-grid-desktop/free-grid-desktop';
import { readFreeGridOptions } from './free-grid-options';
import { FreeGridPhone } from './free-grid-phone/free-grid-phone';
import { FreeGridSettings } from './free-grid-settings/free-grid-settings';

describe('Free grid', () => {
  it.each([FreeGridPhone, FreeGridDesktop])(
    'orders the widgets by their place in %o',
    async (layout) => {
      mountFreeGrid(layout, ['map', 'price', 'photos'], {
        places: [
          { column: 1, row: 4, width: 12, height: 2 },
          { column: 9, row: 1, width: 4, height: 3 },
          { column: 1, row: 1, width: 8, height: 3 },
        ],
      });

      await expect
        .poll(getVisibleTexts)
        .toEqual(['About photos', 'About price', 'About map']);
    },
  );

  it('puts a widget without a place below the others', async () => {
    mountFreeGrid(FreeGridDesktop, ['photos', 'price'], {
      places: [{ column: 1, row: 1, width: 8, height: 3 }],
    });

    await expect.poll(() => getStyle('price', '--row')).toBe('4');
    expect(getStyle('price', '--width')).toBe('12');
  });

  it('never lets a widget stick out of the grid', () => {
    const { places } = readFreeGridOptions({
      places: [{ column: 9, row: 0, width: 12, height: 'tall' }, null],
    });

    expect(places).toEqual([
      { column: 9, row: 1, width: 4, height: 2 },
      { column: 1, row: 1, width: 12, height: 2 },
    ]);
  });

  it('adds a place below the others', async () => {
    const first = { column: 1, row: 1, width: 12, height: 3 };
    const { optionsChange } = mountSettings({ places: [first] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Place another widget' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      places: [first, { column: 1, row: 4, width: 6, height: 2 }],
    });
  });

  it('moves one widget and leaves the others in place', async () => {
    const [first, second] = [
      { column: 1, row: 1, width: 6, height: 3 },
      { column: 7, row: 1, width: 6, height: 3 },
    ];
    const { optionsChange } = mountSettings({ places: [first, second] });
    const widget = await screen.findByRole('group', { name: 'Widget 2' });
    const row = within(widget).getByLabelText('Row');

    await userEvent.clear(row);
    await userEvent.type(row, '5');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenLastCalledWith({
      places: [first, { ...second, row: 5 }],
    });
  });

  function getStyle(label: string, name: string) {
    const cell = screen.getByText(`About ${label}`).parentElement;
    return cell?.style.getPropertyValue(name);
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountFreeGrid(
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
    TestBed.createComponent(FreeGridSettings, {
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
