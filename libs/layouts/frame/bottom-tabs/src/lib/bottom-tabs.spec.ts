import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { BottomTabsDesktop } from './bottom-tabs-desktop/bottom-tabs-desktop';
import { readBottomTabsOptions } from './bottom-tabs-options';
import { BottomTabsPhone } from './bottom-tabs-phone/bottom-tabs-phone';
import { BottomTabsSettings } from './bottom-tabs-settings/bottom-tabs-settings';
import { BottomTabsSkeleton } from './bottom-tabs-skeleton/bottom-tabs-skeleton';

describe.each([
  ['phone', BottomTabsPhone],
  ['desktop', BottomTabsDesktop],
])('bottom-tabs on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the aside',
        'the footer',
        'the header',
        'the main',
        'the navigation',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('bottom-tabs options', () => {
  it('opens the footer when a market wants it in view', async () => {
    mountLayout(BottomTabsPhone, { footer: 'open' });

    const footer = await screen.findByRole('contentinfo');
    expect(within(footer).getByRole<HTMLDetailsElement>('group').open).toBe(
      true,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readBottomTabsOptions({
        bar: 'nonsense',
        footer: 'nonsense',
        rail: 'nonsense',
        hideOnScroll: 'nonsense',
      }),
    ).toEqual({
      bar: 'floating',
      footer: 'folded',
      rail: 'start',
      hideOnScroll: false,
    });
  });
});

describe(BottomTabsSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(BottomTabsSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Hide the tab bar on the way down'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      hideOnScroll: true,
    });
  });
});

describe(BottomTabsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(BottomTabsSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { header, navigation, main, aside, footer }
            : { main },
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
