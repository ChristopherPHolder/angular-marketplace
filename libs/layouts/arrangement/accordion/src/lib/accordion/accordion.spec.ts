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
import { Accordion } from './accordion';
import { readAccordionOptions } from '../accordion-options';
import { AccordionSettings } from '../accordion-settings/accordion-settings';

describe(Accordion, () => {
  it('closes the open part when another opens', async () => {
    mountAccordion(['care', 'sizes', 'returns']);
    await expect.poll(getVisibleTexts).toEqual(['About care']);

    await userEvent.click(screen.getByRole('button', { name: 'sizes' }));

    await expect.poll(getVisibleTexts).toEqual(['About sizes']);
    expect(
      screen.getByRole('button', { name: 'sizes', expanded: true }),
    ).toBeTruthy();
  });

  it('can start closed, and closes a part that is opened again', async () => {
    mountAccordion(['care', 'sizes'], { openFirst: false });
    const care = await screen.findByRole('button', { name: 'care' });
    expect(getVisibleTexts()).toEqual([]);

    await userEvent.click(care);
    await expect.poll(getVisibleTexts).toEqual(['About care']);
    await userEvent.click(care);

    await expect.poll(getVisibleTexts).toEqual([]);
  });

  it('opens and closes all parts at once, over both columns', async () => {
    mountAccordion(['care', 'sizes', 'returns'], { several: true, columns: 2 });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open all' }),
    );
    await expect
      .poll(getVisibleTexts)
      .toEqual(['About care', 'About sizes', 'About returns']);
    await userEvent.click(screen.getByRole('button', { name: 'Close all' }));

    await expect.poll(getVisibleTexts).toEqual([]);
  });

  it('starts with the first part a phone has', async () => {
    setUpPhone();
    mountAccordion(['map', 'care', 'sizes'], {}, { map: 'desktop' });

    await screen.findByRole('button', { name: 'care', expanded: true });
    expect(screen.queryByRole('button', { name: 'map' })).toBeNull();
  });

  it('is a heading of the level the page needs', async () => {
    mountAccordion(['care'], { headingLevel: 2 });

    expect(
      await screen.findByRole('heading', { name: 'care', level: 2 }),
    ).toBeTruthy();
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ look: 'cards' });

    await userEvent.click(
      await screen.findByLabelText('Start with the first part open'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      look: 'cards',
      openFirst: false,
    });
    expect(readAccordionOptions({ columns: 7, headingLevel: 1 })).toEqual({
      openFirst: true,
      several: false,
      look: 'lines',
      columns: 2,
      headingLevel: 2,
    });
  });

  /** jsdom knows no media queries, so this does what the page layout does on a phone. */
  function setUpPhone() {
    const style = document.createElement('style');
    style.textContent = ':root body .core-only-desktop { display: none }';
    document.head.append(style);
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    onTestFinished(() => {
      style.remove();
      vi.unstubAllGlobals();
    });
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountAccordion(
    labels: readonly string[],
    options: Options = {},
    only: Only = {},
  ) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
        inputBinding('only', () => only),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(AccordionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return { optionsChange };
  }
});

/** Which widget is for which screen only. */
type Only = Readonly<Record<string, LayoutItem['only']>>;

@Component({
  selector: 'layout-page',
  imports: [Accordion],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-accordion [items]="items()" [options]="options()" />
  `,
})
class Page {
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});
  readonly only = input<Only>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `item-${index}`,
      label: this.labels()[index],
      content,
      only: this.only()[this.labels()[index]],
    })),
  );
}
