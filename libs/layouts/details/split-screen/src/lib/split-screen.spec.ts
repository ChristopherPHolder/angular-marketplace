import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SplitScreenSettings } from './split-screen-settings/split-screen-settings';
import { SplitScreenSkeleton } from './split-screen-skeleton/split-screen-skeleton';
import { SplitScreen } from './split-screen/split-screen';

describe(SplitScreen, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect
      .poll(readSlots)
      .toBe('media summary main side related actions');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('gives the pictures the whole screen and takes it back', async () => {
    mountPage();
    const button = await screen.findByRole('button', {
      name: 'Larger pictures',
    });

    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('true');

    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('false');
  });
});

describe(SplitScreenSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SplitScreenSettings, {
      bindings: [
        inputBinding('options', () => ({
          mediaSide: 'nonsense',
          mediaShare: 6500,
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side of the pictures on large screens'),
      'end',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      mediaSide: 'end',
      mediaShare: 50,
    });
  });
});

describe(SplitScreenSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SplitScreenSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SplitScreen],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-split-screen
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
