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
import { AccordionDesktop } from './accordion-desktop/accordion-desktop';
import { readAccordionOptions } from './accordion-options';
import { AccordionPhone } from './accordion-phone/accordion-phone';
import { AccordionSettings } from './accordion-settings/accordion-settings';

describe('Accordion', () => {
  it.each([AccordionPhone, AccordionDesktop])(
    'closes the open part when another opens',
    async (layout) => {
      mountAccordion(layout, ['care', 'sizes', 'returns']);
      await expect.poll(getVisibleTexts).toEqual(['About care']);

      await userEvent.click(screen.getByRole('button', { name: 'sizes' }));

      await expect.poll(getVisibleTexts).toEqual(['About sizes']);
      expect(getOpenNames()).toEqual(['sizes']);
    },
  );

  it('closes a part that is opened again, and can start closed', async () => {
    mountAccordion(AccordionPhone, ['care', 'sizes'], { openFirst: false });
    const care = await screen.findByRole('button', { name: 'care' });
    expect(getVisibleTexts()).toEqual([]);

    await userEvent.click(care);
    await expect.poll(getVisibleTexts).toEqual(['About care']);
    await userEvent.click(care);

    await expect.poll(getVisibleTexts).toEqual([]);
  });

  it('opens and closes all parts at once on a desktop', async () => {
    mountAccordion(AccordionDesktop, ['care', 'sizes'], { several: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open all' }),
    );
    await expect.poll(getVisibleTexts).toEqual(['About care', 'About sizes']);
    await userEvent.click(screen.getByRole('button', { name: 'Close all' }));

    await expect.poll(getVisibleTexts).toEqual([]);
  });

  it('moves between the names with the arrow keys, over both columns', async () => {
    mountAccordion(AccordionDesktop, ['care', 'sizes', 'returns'], {
      columns: 2,
    });
    await screen.findByRole('button', { name: 'care' });

    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(document.activeElement?.textContent.trim()).toBe('returns');
    await userEvent.keyboard('{ArrowDown}');

    expect(document.activeElement?.textContent.trim()).toBe('care');
  });

  it('is a heading of the level the page needs', async () => {
    mountAccordion(AccordionPhone, ['care'], { headingLevel: 2 });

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

  function getOpenNames() {
    return screen
      .getAllByRole('button', { expanded: true })
      .map((button) => button.textContent.trim());
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountAccordion(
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
    TestBed.createComponent(AccordionSettings, {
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
