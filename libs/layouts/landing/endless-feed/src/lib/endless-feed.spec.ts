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
import { EndlessFeedDesktop } from './endless-feed-desktop/endless-feed-desktop';
import { readEndlessFeedOptions } from './endless-feed-options';
import { EndlessFeedPhone } from './endless-feed-phone/endless-feed-phone';
import { EndlessFeedSettings } from './endless-feed-settings/endless-feed-settings';
import { EndlessFeedSkeleton } from './endless-feed-skeleton/endless-feed-skeleton';

describe.each([
  ['phone', EndlessFeedPhone],
  ['desktop', EndlessFeedDesktop],
])('endless-feed on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the extra', 'the footer', 'the hero', 'the main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('endless-feed options', () => {
  it('offers the way back up once somebody is far down', async () => {
    mountLayout(EndlessFeedDesktop);
    await screen.findByText('the main');
    expect(
      screen.queryByRole('button', { name: 'Back to the top' }),
    ).toBeNull();

    vi.stubGlobal('scrollY', 5000);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));

    expect(
      await screen.findByRole('button', { name: 'Back to the top' }),
    ).toBeTruthy();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readEndlessFeedOptions({ width: 'nonsense', backToTop: 'nonsense' }),
    ).toEqual({ width: 'narrow', backToTop: true });
  });
});

describe(EndlessFeedSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(EndlessFeedSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Offer a way back to the top'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      backToTop: false,
    });
  });
});

describe(EndlessFeedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(EndlessFeedSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { hero, main, extra, footer } : { main },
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
