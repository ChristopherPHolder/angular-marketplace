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
import { EvenGridDesktop } from './even-grid-desktop/even-grid-desktop';
import { readEvenGridOptions } from './even-grid-options';
import { EvenGridPhone } from './even-grid-phone/even-grid-phone';
import { EvenGridSettings } from './even-grid-settings/even-grid-settings';
import { EvenGridSkeleton } from './even-grid-skeleton/even-grid-skeleton';

describe('Even grid', () => {
  it('lets a widget that is alone in the last row fill it on a phone', async () => {
    mountEvenGrid(EvenGridPhone, ['shoes', 'bags', 'hats']);

    await expect.poll(() => getCell('hats')).toBe('span 2');
    expect(getCell('bags')).toBe('');
  });

  it('leaves a full last row alone', async () => {
    mountEvenGrid(EvenGridPhone, ['shoes', 'bags', 'hats'], {
      phoneColumns: 3,
    });

    await expect.poll(() => getCell('hats')).toBe('span 1');
  });

  it('shows all widgets in order on a desktop', async () => {
    mountEvenGrid(EvenGridDesktop, ['shoes', 'bags', 'hats']);

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About shoes', 'About bags', 'About hats']);
  });

  it('keeps numbers within what a screen can show', () => {
    expect(
      readEvenGridOptions({ minWidth: 5, maxColumns: 99, phoneColumns: '2' }),
    ).toEqual({
      gap: 'medium',
      minWidth: 120,
      maxColumns: 8,
      phoneColumns: 2,
      sameHeight: true,
    });
  });

  it('gives a number that was emptied its default back', async () => {
    const { optionsChange } = mountSettings({ maxColumns: 6 });

    await userEvent.clear(
      await screen.findByLabelText('Most columns on a desktop'),
    );
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({ maxColumns: 4 });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(EvenGridSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getCell(label: string) {
    const cell = screen.getByText(`About ${label}`).parentElement;
    return cell?.style.gridColumn;
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountEvenGrid(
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
