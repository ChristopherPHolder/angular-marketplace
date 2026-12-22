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
import { FullScreenFeedDesktop } from './full-screen-feed-desktop/full-screen-feed-desktop';
import { readFullScreenFeedOptions } from './full-screen-feed-options';
import { FullScreenFeedPhone } from './full-screen-feed-phone/full-screen-feed-phone';
import { FullScreenFeedSettings } from './full-screen-feed-settings/full-screen-feed-settings';
import { FullScreenFeedSkeleton } from './full-screen-feed-skeleton/full-screen-feed-skeleton';

describe.each([
  ['phone', FullScreenFeedPhone],
  ['desktop', FullScreenFeedDesktop],
])('full-screen-feed on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the filters',
        'the footer',
        'the main',
        'the map',
        'the summary',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('full-screen-feed options', () => {
  it('leaves out the buttons', async () => {
    mountLayout(FullScreenFeedDesktop, { controls: false });

    expect(
      (await screen.findByRole('region', { name: 'Results' })).textContent,
    ).toBe('the main');
    expect(screen.queryByRole('button', { name: 'Next result' })).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readFullScreenFeedOptions({ controls: 'nonsense', dim: 'nonsense' }),
    ).toEqual({ controls: true, dim: true });
  });
});

describe(FullScreenFeedSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FullScreenFeedSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Buttons for the next and previous result'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      controls: false,
    });
  });
});

describe(FullScreenFeedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FullScreenFeedSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { summary, filters, main, map, footer } : { main },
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
