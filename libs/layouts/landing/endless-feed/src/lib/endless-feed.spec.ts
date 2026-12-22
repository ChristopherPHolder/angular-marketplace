import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { EndlessFeedSettings } from './endless-feed-settings/endless-feed-settings';
import { EndlessFeedSkeleton } from './endless-feed-skeleton/endless-feed-skeleton';
import { EndlessFeed } from './endless-feed/endless-feed';

describe(EndlessFeed, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero extra main footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('offers the way back up once somebody is far down', async () => {
    mountPage();
    await screen.findByText('the main');
    expect(
      screen.queryByRole('button', { name: 'Back to the top' }),
    ).toBeNull();

    vi.stubGlobal('scrollY', 5000);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));

    expect(
      await screen.findByRole('button', { name: 'Back to the top' }),
    ).toBeTruthy();
  });
});

describe(EndlessFeedSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(EndlessFeedSettings, {
      bindings: [
        inputBinding('options', () => ({
          width: 'nonsense',
          backToTop: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Offer a way back to the top',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      width: 'narrow',
      backToTop: false,
    });
  });
});

describe(EndlessFeedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(EndlessFeedSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [EndlessFeed],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-endless-feed
      [options]="options()"
      [slots]="
        full()
          ? {
              hero: { content: hero },
              main: { content: main },
              extra: { content: extra },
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
