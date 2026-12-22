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
import { ImmersiveDesktop } from './immersive-desktop/immersive-desktop';
import { readImmersiveOptions } from './immersive-options';
import { ImmersivePhone } from './immersive-phone/immersive-phone';
import { ImmersiveSettings } from './immersive-settings/immersive-settings';
import { ImmersiveSkeleton } from './immersive-skeleton/immersive-skeleton';

describe.each([
  ['phone', ImmersivePhone],
  ['desktop', ImmersiveDesktop],
])('immersive on a %s', (_, layout) => {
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

describe('immersive options', () => {
  it('opens and closes the extra panel', async () => {
    mountLayout(ImmersiveDesktop, { asideOpen: true });
    const button = await screen.findByRole('button', { name: 'Show less' });
    expect(button.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readImmersiveOptions({ header: 'nonsense', asideOpen: 'nonsense' }),
    ).toEqual({ header: 'clear', asideOpen: false });
  });
});

describe(ImmersiveSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ImmersiveSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the extra panel open'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      asideOpen: true,
    });
  });
});

describe(ImmersiveSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ImmersiveSkeleton, {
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
