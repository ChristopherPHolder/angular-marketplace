import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SearchFirstSettings } from './search-first-settings/search-first-settings';
import { SearchFirstSkeleton } from './search-first-skeleton/search-first-skeleton';
import { SearchFirst } from './search-first/search-first';

describe(SearchFirst, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero main extra footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('goes to the search with /, but not while somebody types', async () => {
    mountPage();
    const search = await screen.findByRole('searchbox');

    await userEvent.keyboard('/');
    expect(document.activeElement).toBe(search);

    await userEvent.keyboard('and/or');
    expect(search).toHaveProperty('value', 'and/or');
  });

  it('mentions the shortcut only when it works', async () => {
    mountPage({ shortcut: false });

    await screen.findByText('the hero');

    await expect
      .poll(() => screen.queryByText('Press / to search from anywhere'))
      .toBeNull();
  });
});

describe(SearchFirstSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SearchFirstSettings, {
      bindings: [
        inputBinding('options', () => ({
          searchAt: 'nonsense',
          shortcut: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Press / to search on large screens',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      searchAt: 'bottom',
      shortcut: false,
    });
  });
});

describe(SearchFirstSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SearchFirstSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SearchFirst],
  template: `
    <ng-template #hero
      ><p>the hero</p>
      <input type="search"
    /></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-search-first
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
