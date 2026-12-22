import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { CompactSettings } from './compact-settings/compact-settings';
import { CompactSkeleton } from './compact-skeleton/compact-skeleton';
import { Compact } from './compact/compact';

describe(Compact, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect
      .poll(readSlots)
      .toBe('media summary actions main side related');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('unfolds everything from the start', async () => {
    mountPage({ unfolded: true });

    const folds = async () =>
      (await screen.findAllByText(/Good to know|Similar/)).map(
        (title) => title.closest('details')?.open,
      );

    await expect.poll(folds).toEqual([true, true]);
  });
});

describe(CompactSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(CompactSettings, {
      bindings: [
        inputBinding('options', () => ({
          unfolded: 'nonsense',
          thumbnail: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with everything unfolded',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      unfolded: true,
      thumbnail: 'small',
    });
  });
});

describe(CompactSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(CompactSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Compact],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-compact
      [options]="options()"
      [slots]="
        full()
          ? {
              media: { content: media },
              summary: { content: summary },
              main: { content: main },
              side: { content: side },
              related: { content: related },
              actions: { content: actions },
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
