import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { AccordionDesktop } from './accordion-desktop/accordion-desktop';
import { readAccordionOptions } from './accordion-options';
import { AccordionPhone } from './accordion-phone/accordion-phone';
import { AccordionSettings } from './accordion-settings/accordion-settings';
import { AccordionSkeleton } from './accordion-skeleton/accordion-skeleton';

describe.each([
  ['phone', AccordionPhone],
  ['desktop', AccordionDesktop],
])('accordion on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the main', 'the progress', 'the summary', 'the trust']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('accordion options', () => {
  it('opens the order first', async () => {
    mountLayout(AccordionPhone, { first: 'summary' });

    const parts = await screen.findAllByRole<HTMLDetailsElement>('group');
    expect(parts.map((part) => part.open)).toEqual([true, false, false]);
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readAccordionOptions({ first: 'nonsense', numbered: 'nonsense' }),
    ).toEqual({ first: 'main', numbered: true });
  });
});

describe(AccordionSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(AccordionSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(await screen.findByLabelText('Number the parts'));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      numbered: false,
    });
  });
});

describe(AccordionSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(AccordionSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { progress, main, summary, trust } : { main },
        }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountLayout(
  layout: Type<unknown>,
  options: Options = {},
  full = true,
) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    getSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent)
        .sort(),
  };
}
