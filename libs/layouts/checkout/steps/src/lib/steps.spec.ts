import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { StepsSettings } from './steps-settings/steps-settings';
import { StepsSkeleton } from './steps-skeleton/steps-skeleton';
import { Steps } from './steps/steps';

describe(Steps, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('progress main trust summary');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('has the order in the page once, for every screen', async () => {
    mountPage({ progress: 'top' });

    const order = await screen.findByRole('complementary', {
      name: 'Your order',
    });

    expect(within(order).getByText('the summary')).toBeTruthy();
    await expect.poll(() => order.id).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Show my order' })
        .getAttribute('popovertarget'),
    ).toBe(order.id);
  });
});

describe(StepsSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(StepsSettings, {
      bindings: [
        inputBinding('options', () => ({
          progress: 'nonsense',
          card: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Put the step on a card on large screens',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      progress: 'beside',
      card: false,
    });
  });
});

describe(StepsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(StepsSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Steps],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <layout-checkout-steps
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
