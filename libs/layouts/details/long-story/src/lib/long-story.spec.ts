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
import { LongStoryDesktop } from './long-story-desktop/long-story-desktop';
import { readLongStoryOptions } from './long-story-options';
import { LongStoryPhone } from './long-story-phone/long-story-phone';
import { LongStorySettings } from './long-story-settings/long-story-settings';
import { LongStorySkeleton } from './long-story-skeleton/long-story-skeleton';

describe.each([
  ['phone', LongStoryPhone],
  ['desktop', LongStoryDesktop],
])('long-story on a %s', (_, layout) => {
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

describe('long-story options', () => {
  it('goes to a chapter', async () => {
    mountLayout(LongStoryDesktop);

    await userEvent.click(
      await screen.findByRole('button', { name: 'What comes next' }),
    );

    await expect
      .poll(() => document.activeElement?.textContent)
      .toBe('the related');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readLongStoryOptions({ chapters: 'nonsense', measure: 'nonsense' }),
    ).toEqual({ chapters: true, measure: 'narrow' });
  });
});

describe(LongStorySettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(LongStorySettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(await screen.findByLabelText('Show the chapters'));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      chapters: false,
    });
  });
});

describe(LongStorySkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(LongStorySkeleton, {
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
