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
import { GalleryFirstDesktop } from './gallery-first-desktop/gallery-first-desktop';
import { readGalleryFirstOptions } from './gallery-first-options';
import { GalleryFirstPhone } from './gallery-first-phone/gallery-first-phone';
import { GalleryFirstSettings } from './gallery-first-settings/gallery-first-settings';
import { GalleryFirstSkeleton } from './gallery-first-skeleton/gallery-first-skeleton';

describe.each([
  ['phone', GalleryFirstPhone],
  ['desktop', GalleryFirstDesktop],
])('gallery-first on a %s', (_, layout) => {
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

describe('gallery-first options', () => {
  it('moves the buttons from the bar into the side column', async () => {
    mountLayout(GalleryFirstDesktop, { actionsInBar: false });

    const aside = await screen.findByRole('complementary');
    expect(
      within(aside).getByRole('group', { name: 'Actions' }).textContent,
    ).toBe('the actions');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readGalleryFirstOptions({ height: 'nonsense', actionsInBar: 'nonsense' }),
    ).toEqual({ height: 'tall', actionsInBar: true });
  });
});

describe(GalleryFirstSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(GalleryFirstSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Keep the buttons in view on large screens'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      actionsInBar: false,
    });
  });
});

describe(GalleryFirstSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(GalleryFirstSkeleton, {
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
