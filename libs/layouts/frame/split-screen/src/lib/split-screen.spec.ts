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
import { SplitScreenDesktop } from './split-screen-desktop/split-screen-desktop';
import { readSplitScreenOptions } from './split-screen-options';
import { SplitScreenPhone } from './split-screen-phone/split-screen-phone';
import { SplitScreenSettings } from './split-screen-settings/split-screen-settings';
import { SplitScreenSkeleton } from './split-screen-skeleton/split-screen-skeleton';

describe.each([
  ['phone', SplitScreenPhone],
  ['desktop', SplitScreenDesktop],
])('split-screen on a %s', (_, layout) => {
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

describe('split-screen options', () => {
  it('starts at the chosen share and moves with the arrow keys', async () => {
    mountLayout(SplitScreenDesktop, { share: 40 });
    const line = await screen.findByRole('separator');
    expect(line.getAttribute('aria-valuenow')).toBe('40');

    line.focus();
    await userEvent.keyboard('{ArrowRight}');

    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('45');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSplitScreenOptions({ share: 7000, asideFirst: 'nonsense' }),
    ).toEqual({ share: 50, asideFirst: false });
  });
});

describe(SplitScreenSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SplitScreenSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Put the second half first'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      asideFirst: true,
    });
  });
});

describe(SplitScreenSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SplitScreenSkeleton, {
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
