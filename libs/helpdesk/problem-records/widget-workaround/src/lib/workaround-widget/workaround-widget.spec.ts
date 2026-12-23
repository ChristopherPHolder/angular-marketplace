import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { incidentTitle } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
} from '@marketplace/entities/incident/testing';
import {
  ProblemRecordsSeed,
  provideProblemRecordsFakes,
} from '@marketplace/helpdesk/problem-records/testing';
import { WorkaroundWidget } from '../workaround-widget/workaround-widget';

const incident = incidentMother.build({ id: 'demo:1', status: 'working' });

describe(WorkaroundWidget, () => {
  it('leads to all about it', async () => {
    mountWorkaround();

    const link = await screen.findByRole('link', {
      name: 'Open known problem',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/helpdesk/problem-records');
  });

  it('disappears when there is nothing to show', async () => {
    mountWorkaround({
      seed: { incidents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No problem is known');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWorkaround({ seed: { incidents: [] } });

    const words = await screen.findByText('No problem is known');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWorkaround({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWorkaround();

    expect(
      (await screen.findAllByText(incidentTitle(incident))).length,
    ).toBeGreaterThan(0);
  });

  function mountWorkaround({
    seed = { incidents: [incident] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProblemRecordsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProblemRecordsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(IncidentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WorkaroundWidget);
    return repository;
  }
});
