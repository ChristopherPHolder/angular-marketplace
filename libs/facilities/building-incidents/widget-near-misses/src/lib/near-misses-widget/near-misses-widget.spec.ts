import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  BuildingIncidentsSeed,
  provideBuildingIncidentsFakes,
} from '@marketplace/facilities/building-incidents/testing';
import { NearMissesWidget } from '../near-misses-widget/near-misses-widget';

describe(NearMissesWidget, () => {
  it('names the groups and what they come to', async () => {
    mountNearMisses();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountNearMisses({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountNearMisses({
      seed: { incidents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing happened');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNearMisses({ seed: { incidents: [] } });

    const words = await screen.findByText('Nothing happened');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNearMisses({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNearMisses({
    seed = { incidents: incidentMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BuildingIncidentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBuildingIncidentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(IncidentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NearMissesWidget);
    return repository;
  }
});
