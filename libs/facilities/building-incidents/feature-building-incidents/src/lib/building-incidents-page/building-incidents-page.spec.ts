import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  BuildingIncidentsSeed,
  provideBuildingIncidentsFakes,
} from '@marketplace/facilities/building-incidents/testing';
import { BuildingIncidentsPage } from '../building-incidents-page/building-incidents-page';

describe(BuildingIncidentsPage, () => {
  it('shows what there is', async () => {
    const incidents = incidentMother.list(3, {});
    await openPage({ incidents });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Building incidents',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(incidentTitle(incidents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      incidents: [
        incidentMother.build({ id: 'demo:1', title: 'Lantern' }),
        incidentMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ incidents: incidentMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const incidents = incidentMother.list(1, {});
    await openPage({ incidents }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(IncidentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(incidentTitle(incidents[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ incidents: incidentMother.list(2, { status: 'open' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start work (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(IncidentRepositoryFake)
          .getIncidents()
          .map(({ status }) => status),
      )
      .toEqual(['working', 'working']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = incidentMother.list(2);
    await openPage(
      {
        incidents: [
          { ...first, status: 'open' },
          { ...second, status: 'working' },
        ],
      },
      '?status=working',
    );

    expect(
      (await screen.findAllByText(incidentTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(incidentTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: BuildingIncidentsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideBuildingIncidentsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BuildingIncidentsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(IncidentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
