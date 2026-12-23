import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  DirectorySeed,
  provideDirectoryFakes,
} from '@marketplace/stores/directory/testing';
import { StoreStatusWidget } from '../store-status-widget/store-status-widget';

describe(StoreStatusWidget, () => {
  it('shows no more than the market wants', async () => {
    mountStoreStatus({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(storeMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountStoreStatus({ label: 'In a tab' });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Our stores' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountStoreStatus({ seed: { stores: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no stores yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStoreStatus({ seed: { stores: [] } });

    const words = await screen.findByText('There are no stores yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStoreStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'table'])('says what matters as “%s”', async (design) => {
    mountStoreStatus({ design });

    expect(
      (await screen.findAllByText(storeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountStoreStatus({
    seed = { stores: storeMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DirectorySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDirectoryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StoreStatusWidget);
    return repository;
  }
});
