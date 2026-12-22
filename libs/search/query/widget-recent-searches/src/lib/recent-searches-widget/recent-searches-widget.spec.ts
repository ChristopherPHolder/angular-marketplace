import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { RecentSearches } from '@marketplace/search/query/data-access';
import {
  QuerySeed,
  provideQueryFakes,
} from '@marketplace/search/query/testing';
import { RecentSearchesOptions } from '../recent-searches-options';
import { RecentSearchesSettings } from '../recent-searches-settings/recent-searches-settings';
import { RecentSearchesWidget } from '../recent-searches-widget/recent-searches-widget';

describe(RecentSearchesWidget, () => {
  it('leads back to the same results', async () => {
    mountRecentSearches();

    const link = await screen.findByRole('link', { name: 'blue lamp' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/search/results/results?q=blue%20lamp');
  });

  it('forgets one, and keeps the others', async () => {
    mountRecentSearches();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Forget blue lamp' }),
    );

    await expect.poll(() => screen.queryByText('blue lamp')).toBeNull();
    expect(screen.getByText('road bike')).toBeInstanceOf(HTMLElement);
  });

  it('disappears once everything is forgotten', async () => {
    mountRecentSearches();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Forget all of them' }),
    );

    const words = await screen.findByText('What you look for shows up here');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountRecentSearches();

    expect((await screen.findAllByText('road bike')).length).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountRecentSearches({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: QuerySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQueryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const recent = TestBed.inject(RecentSearches);
    ['blue lamp', 'road bike'].forEach((text) => recent.remember(text));
    TestBed.createComponent(RecentSearchesWidget);
    return recent;
  }

  function mountSettings(options: Partial<RecentSearchesOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<RecentSearchesOptions>) => void>();
    TestBed.createComponent(RecentSearchesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
