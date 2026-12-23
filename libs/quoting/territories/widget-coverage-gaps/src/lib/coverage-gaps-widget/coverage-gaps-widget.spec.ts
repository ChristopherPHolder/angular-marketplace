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
import { CoverageGapsWidget } from '../coverage-gaps-widget/coverage-gaps-widget';

describe(CoverageGapsWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountCoverageGaps({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No prospect is open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCoverageGaps({ seed: { companies: [] } });

    const words = await screen.findByText('No prospect is open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCoverageGaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCoverageGaps();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCoverageGaps({
    seed = { companies: companyMother.list(4, { status: 'prospect' }) },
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
    TestBed.createComponent(CoverageGapsWidget);
    return repository;
  }
});
