import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { FullScreenFeedSettings } from './full-screen-feed-settings/full-screen-feed-settings';
import { FullScreenFeedSkeleton } from './full-screen-feed-skeleton/full-screen-feed-skeleton';
import { FullScreenFeed } from './full-screen-feed/full-screen-feed';

describe(FullScreenFeed, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('summary filters map footer main');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('goes to the next result with the arrow keys', async () => {
    const scrollBy = vi.fn();
    HTMLElement.prototype.scrollBy = scrollBy;
    onTestFinished(
      () => void Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy'),
    );
    mountPage();
    const results = await screen.findByRole('region', { name: 'Results' });

    results.focus();
    await userEvent.keyboard('{ArrowDown}');

    expect(scrollBy).toHaveBeenCalledOnce();
  });

  it('leaves out the buttons', async () => {
    mountPage({ controls: false });

    await screen.findByText('the main');

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Next result' }))
      .toBeNull();
  });
});

describe(FullScreenFeedSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(FullScreenFeedSettings, {
      bindings: [
        inputBinding('options', () => ({
          controls: 'nonsense',
          dim: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Buttons for the next and previous result',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      controls: false,
      dim: true,
    });
  });
});

describe(FullScreenFeedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(FullScreenFeedSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [FullScreenFeed],
  template: `
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #filters><p>the filters</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #map><p>the map</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-results-full-screen-feed
      [options]="options()"
      [slots]="
        full()
          ? {
              summary: { content: summary },
              filters: { content: filters },
              main: { content: main },
              map: { content: map },
              footer: { content: footer },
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
