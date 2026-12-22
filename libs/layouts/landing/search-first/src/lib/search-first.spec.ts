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
import { SearchFirstDesktop } from './search-first-desktop/search-first-desktop';
import { readSearchFirstOptions } from './search-first-options';
import { SearchFirstPhone } from './search-first-phone/search-first-phone';
import { SearchFirstSettings } from './search-first-settings/search-first-settings';
import { SearchFirstSkeleton } from './search-first-skeleton/search-first-skeleton';

describe.each([
  ['phone', SearchFirstPhone],
  ['desktop', SearchFirstDesktop],
])('search-first on a %s', (_, layout) => {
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

describe('search-first options', () => {
  it('mentions the shortcut only when it works', async () => {
    mountLayout(SearchFirstDesktop, { shortcut: false });

    expect(await screen.findByText('the hero')).toBeTruthy();
    expect(screen.queryByText('Press / to search from anywhere')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSearchFirstOptions({ searchAt: 'nonsense', shortcut: 'nonsense' }),
    ).toEqual({ searchAt: 'bottom', shortcut: true });
  });
});

describe(SearchFirstSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SearchFirstSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Press / to search on large screens'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      shortcut: false,
    });
  });
});

describe(SearchFirstSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SearchFirstSkeleton, {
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
