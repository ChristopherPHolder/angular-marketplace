import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  ContractorsSeed,
  provideContractorsFakes,
} from '@marketplace/facilities/contractors/testing';
import { OnSiteNowWidget } from '../on-site-now-widget/on-site-now-widget';

describe(OnSiteNowWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOnSiteNow({ options: { count: 2 } });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(screen.queryByText(supplierMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOnSiteNow({ label: 'In a tab' });

    await screen.findAllByText(supplierMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Contractors' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOnSiteNow({ seed: { suppliers: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No contractor is approved');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOnSiteNow({ seed: { suppliers: [] } });

    const words = await screen.findByText('No contractor is approved');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOnSiteNow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOnSiteNow();

    expect(
      (await screen.findAllByText(supplierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOnSiteNow({
    seed = { suppliers: supplierMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ContractorsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideContractorsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SupplierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OnSiteNowWidget);
    return repository;
  }
});
