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
import { StepsDesktop } from './steps-desktop/steps-desktop';
import { readStepsOptions } from './steps-options';
import { StepsPhone } from './steps-phone/steps-phone';
import { StepsSettings } from './steps-settings/steps-settings';
import { StepsSkeleton } from './steps-skeleton/steps-skeleton';

describe.each([
  ['phone', StepsPhone],
  ['desktop', StepsDesktop],
])('steps on a %s', (_, layout) => {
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

describe('steps options', () => {
  it('puts the order below the step instead of behind a button', async () => {
    mountLayout(StepsPhone, { orderButton: false });

    expect(
      (await screen.findByRole('region', { name: 'Your order' })).textContent,
    ).toBe('the summary');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readStepsOptions({ progress: 'nonsense', orderButton: 'nonsense' }),
    ).toEqual({ progress: 'beside', orderButton: true });
  });
});

describe(StepsSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(StepsSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Fold the order away on phones'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      orderButton: false,
    });
  });
});

describe(StepsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(StepsSkeleton, {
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
