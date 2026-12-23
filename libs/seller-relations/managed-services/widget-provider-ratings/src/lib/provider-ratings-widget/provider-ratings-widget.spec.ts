import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  ManagedServicesSeed,
  provideManagedServicesFakes,
} from '@marketplace/seller-relations/managed-services/testing';
import { ProviderRatingsWidget } from '../provider-ratings-widget/provider-ratings-widget';

describe(ProviderRatingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountProviderRatings({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(partnerMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountProviderRatings({ label: 'In a tab' });

    await screen.findAllByText(partnerMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Providers' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountProviderRatings({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No provider yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountProviderRatings({ seed: { partners: [] } });

    const words = await screen.findByText('No provider yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountProviderRatings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountProviderRatings();

    expect(
      (await screen.findAllByText(partnerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountProviderRatings({
    seed = { partners: partnerMother.list(4, { orders: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ManagedServicesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideManagedServicesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ProviderRatingsWidget);
    return repository;
  }
});
