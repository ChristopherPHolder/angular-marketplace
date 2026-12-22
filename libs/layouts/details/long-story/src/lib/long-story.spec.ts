import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LongStorySettings } from './long-story-settings/long-story-settings';
import { LongStorySkeleton } from './long-story-skeleton/long-story-skeleton';
import { LongStory } from './long-story/long-story';

describe(LongStory, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect
      .poll(readSlots)
      .toBe('media summary main side actions related');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('goes to a chapter', async () => {
    mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make it yours' }),
    );

    expect(document.activeElement?.textContent).toBe('the actions');
  });

  it('leaves out the chapters', async () => {
    mountPage({ chapters: false });

    await screen.findByText('the main');

    await expect.poll(() => screen.queryByRole('navigation')).toBeNull();
  });
});

describe(LongStorySettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(LongStorySettings, {
      bindings: [
        inputBinding('options', () => ({
          chapters: 'nonsense',
          measure: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Show the chapters' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      chapters: false,
      measure: 'narrow',
    });
  });
});

describe(LongStorySkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(LongStorySkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [LongStory],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-long-story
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
