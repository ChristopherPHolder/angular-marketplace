import {
  Component,
  Service,
  inject,
  input,
  inputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { LoadingMoreChoice, addPage } from './loading-more';
import { LoadingMoreDirective } from './loading-more-directive';

describe(addPage, () => {
  const [chair, table, lamp] = [
    { id: 'chair' },
    { id: 'table' },
    { id: 'lamp' },
  ];

  it('adds to the list without showing anything twice', () => {
    expect(addPage('endless', [chair, table], [table, lamp])).toEqual([
      chair,
      table,
      lamp,
    ]);
  });

  it('replaces the list when there are pages', () => {
    expect(addPage('pages', [chair, table], [lamp])).toEqual([lamp]);
  });
});

describe(LoadingMoreDirective, () => {
  it('loads by itself, and again while the button stays in view', async () => {
    const { browser, readLoads, finishLoading } = await mountList('endless');

    browser.scrollTo(getButton());
    await expect.poll(readLoads).toBe(1);

    finishLoading();
    await expect.poll(readLoads).toBe(2);
  });

  it('lets people reach the footer after a few pages', async () => {
    const { browser, readLoads, finishLoading } = await mountList('endless');
    browser.scrollTo(getButton());
    await expect.poll(readLoads).toBe(1);
    finishLoading();
    await expect.poll(readLoads).toBe(2);

    finishLoading();
    await expect.poll(isBusy).toBe(false);
    expect(readLoads()).toBe(2);

    await userEvent.click(getButton());
    expect(readLoads()).toBe(3);
  });

  it('waits for a click when the market wants a button', async () => {
    const { browser, readLoads } = await mountList('button');

    browser.scrollTo(getButton());
    await userEvent.click(getButton());
    await expect.poll(isBusy).toBe(true);
    await userEvent.click(getButton());

    expect(readLoads()).toBe(1);
  });

  it('works with a click where the browser can not watch scrolling', async () => {
    TestBed.createComponent(List, {
      bindings: [inputBinding('choice', () => 'endless')],
    });

    await userEvent.click(await screen.findByRole('button'));

    expect(TestBed.inject(Loads).count()).toBe(1);
  });

  it('hides at the end of the list', async () => {
    await mountList('button');

    TestBed.inject(Loads).hasMore.set(false);

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });

  const getButton = () => screen.getByRole('button', { name: 'Show more' });
  const isBusy = () => getButton().ariaDisabled === 'true';

  async function mountList(choice: LoadingMoreChoice) {
    const browser = fakeIntersectionObserver();
    onTestFinished(browser.restore);
    TestBed.createComponent(List, {
      bindings: [inputBinding('choice', () => choice)],
    });
    await expect.poll(() => browser.isWatching(getButton())).toBe(true);
    const loads = TestBed.inject(Loads);
    return {
      browser,
      readLoads: () => loads.count(),
      finishLoading: () => loads.loading.set(false),
    };
  }
});

@Service()
class Loads {
  readonly count = signal(0);
  readonly loading = signal(false);
  readonly hasMore = signal(true);

  start() {
    this.count.update((count) => count + 1);
    this.loading.set(true);
  }
}

@Component({
  selector: 'interaction-list',
  imports: [LoadingMoreDirective],
  template: `<button
    type="button"
    [interactionLoadingMore]="choice()"
    [loading]="loads.loading()"
    [hasMore]="loads.hasMore()"
    [pagesInARow]="2"
    (loadMore)="loads.start()"
  >
    Show more
  </button>`,
})
class List {
  readonly choice = input.required<LoadingMoreChoice>();
  protected readonly loads = inject(Loads);
}
