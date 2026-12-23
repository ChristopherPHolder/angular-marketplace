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
  ProblemRecordsSeed,
  provideProblemRecordsFakes,
} from '@marketplace/helpdesk/problem-records/testing';
import { FixStatusWidget } from '../fix-status-widget/fix-status-widget';

describe(FixStatusWidget, () => {
  it('adds up what counts', async () => {
    mountFixStatus();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountFixStatus({ seed: { incidents: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No problems were recorded');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFixStatus({ seed: { incidents: [] } });

    const words = await screen.findByText('No problems were recorded');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFixStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFixStatus({
    seed = { incidents: incidentMother.list(4, { status: 'resolved' }) },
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
    TestBed.createComponent(FixStatusWidget);
    return repository;
  }
});
