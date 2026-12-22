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
import { OnePageDesktop } from './one-page-desktop/one-page-desktop';
import { readOnePageOptions } from './one-page-options';
import { OnePagePhone } from './one-page-phone/one-page-phone';
import { OnePageSettings } from './one-page-settings/one-page-settings';
import { OnePageSkeleton } from './one-page-skeleton/one-page-skeleton';

describe.each([
  ['phone', OnePagePhone],
  ['desktop', OnePageDesktop],
])('one-page on a %s', (_, layout) => {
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

describe('one-page options', () => {
  it('shows the order unfolded', async () => {
    mountLayout(OnePagePhone, { summaryOpen: true });

    expect((await screen.findByRole<HTMLDetailsElement>('group')).open).toBe(
      true,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readOnePageOptions({ summaryOpen: 'nonsense', summarySide: 'nonsense' }),
    ).toEqual({ summaryOpen: false, summarySide: 'end' });
  });
});

describe(OnePageSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(OnePageSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the order unfolded on phones'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      summaryOpen: true,
    });
  });
});

describe(OnePageSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(OnePageSkeleton, {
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
