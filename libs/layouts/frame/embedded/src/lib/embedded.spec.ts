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
import { EmbeddedDesktop } from './embedded-desktop/embedded-desktop';
import { readEmbeddedOptions } from './embedded-options';
import { EmbeddedPhone } from './embedded-phone/embedded-phone';
import { EmbeddedSettings } from './embedded-settings/embedded-settings';
import { EmbeddedSkeleton } from './embedded-skeleton/embedded-skeleton';

describe.each([
  ['phone', EmbeddedPhone],
  ['desktop', EmbeddedDesktop],
])('embedded on a %s', (_, layout) => {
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

describe('embedded options', () => {
  it('shows the menu as a row', async () => {
    mountLayout(EmbeddedPhone, { menu: 'row' });

    const menu = await screen.findByRole('navigation', { name: 'Main menu' });
    expect(menu.textContent).toBe('the navigation');
    expect(screen.queryByText('Menu')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(readEmbeddedOptions({ menu: 'nonsense', edge: 'nonsense' })).toEqual(
      { menu: 'button', edge: 'card' },
    );
  });
});

describe(EmbeddedSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(EmbeddedSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(await screen.findByLabelText('Menu'), 'row');

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      menu: 'row',
    });
  });
});

describe(EmbeddedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(EmbeddedSkeleton, {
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
