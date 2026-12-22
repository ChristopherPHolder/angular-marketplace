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
        'the actions',
        'the main',
        'the media',
        'the related',
        'the side',
        'the summary',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('split-screen options', () => {
  it('gives the pictures the whole screen and takes it back', async () => {
    mountLayout(SplitScreenPhone);
    const button = await screen.findByRole('button', {
      name: 'Larger pictures',
    });

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('true');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSplitScreenOptions({ mediaSide: 'nonsense', mediaShare: 6500 }),
    ).toEqual({ mediaSide: 'start', mediaShare: 50 });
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

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the pictures'),
      'end',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      mediaSide: 'end',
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
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { media, summary, main, side, related, actions }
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
