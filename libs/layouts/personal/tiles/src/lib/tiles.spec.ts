import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { TilesSettings } from './tiles-settings/tiles-settings';
import { TilesSkeleton } from './tiles-skeleton/tiles-skeleton';
import { Tiles } from './tiles/tiles';

describe(Tiles, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation side main');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the page above the tiles', async () => {
    mountPage({ mainFirst: true });

    const host = (await screen.findByText('the main')).closest(
      'layout-personal-tiles',
    );

    await expect.poll(() => host?.className).toBe('main-first');
  });
});

describe(TilesSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TilesSettings, {
      bindings: [
        inputBinding('options', () => ({
          size: 'nonsense',
          mainFirst: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Put the page above the tiles',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      size: 'airy',
      mainFirst: true,
    });
  });
});

describe(TilesSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TilesSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Tiles],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <layout-personal-tiles
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              side: { content: side },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
