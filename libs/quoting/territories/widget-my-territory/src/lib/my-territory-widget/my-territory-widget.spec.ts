import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import {
  TerritoriesSeed,
  provideTerritoriesFakes,
} from '@marketplace/quoting/territories/testing';
import { MyTerritoryWidget } from '../my-territory-widget/my-territory-widget';

describe(MyTerritoryWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountMyTerritory({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No account is yours yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyTerritory({ seed: { companies: [] } });

    const words = await screen.findByText('No account is yours yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyTerritory({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyTerritory();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMyTerritory({
    seed = {
      companies: companyMother.list(4, {
        status: 'active',
        managerId: 'demo:1',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TerritoriesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTerritoriesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CompanyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyTerritoryWidget);
    return repository;
  }
});
