import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { AccordionSettings } from './accordion-settings/accordion-settings';
import { AccordionSkeleton } from './accordion-skeleton/accordion-skeleton';
import { Accordion } from './accordion/accordion';

describe(Accordion, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('progress summary main trust');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('opens the order first', async () => {
    mountPage({ first: 'summary' });
    await screen.findByText('the main');

    await expect
      .poll(() =>
        screen
          .getAllByRole<HTMLDetailsElement>('group')
          .map((part) => part.open),
      )
      .toEqual([true, false, false]);
  });
});

describe(AccordionSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(AccordionSettings, {
      bindings: [
        inputBinding('options', () => ({
          first: 'nonsense',
          numbered: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Number the parts' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      first: 'main',
      numbered: false,
    });
  });
});

describe(AccordionSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(AccordionSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Accordion],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <layout-checkout-accordion
      [options]="options()"
      [slots]="
        full()
          ? {
              progress: { content: progress },
              main: { content: main },
              summary: { content: summary },
              trust: { content: trust },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
