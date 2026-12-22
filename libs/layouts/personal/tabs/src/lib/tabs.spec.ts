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
import { TabsDesktop } from './tabs-desktop/tabs-desktop';
import { readTabsOptions } from './tabs-options';
import { TabsPhone } from './tabs-phone/tabs-phone';
import { TabsSettings } from './tabs-settings/tabs-settings';
import { TabsSkeleton } from './tabs-skeleton/tabs-skeleton';

describe.each([
  ['phone', TabsPhone],
  ['desktop', TabsDesktop],
])('tabs on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the header', 'the main', 'the navigation', 'the side']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('tabs options', () => {
  it('moves the tabs below the page', async () => {
    const { getSlots } = mountLayout(TabsPhone, { tabsAt: 'bottom' });

    await expect.poll(() => getSlots().length).toBe(4);
    const [main, menu] = [
      screen.getByText('the main'),
      screen.getByText('the navigation'),
    ];
    expect(main.compareDocumentPosition(menu)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(readTabsOptions({ tabsAt: 'nonsense', side: 'nonsense' })).toEqual({
      tabsAt: 'top',
      side: 'beside',
    });
  });
});

describe(TabsSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TabsSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Where the tabs are on phones'),
      'bottom',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      tabsAt: 'bottom',
    });
  });
});

describe(TabsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TabsSkeleton, {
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
    <ng-template #side><p>the side</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { header, navigation, main, side } : { main },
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
