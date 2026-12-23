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
  NonconformitiesSeed,
  provideNonconformitiesFakes,
} from '@marketplace/quality/nonconformities/testing';
import { RepeatDefectsWidget } from '../repeat-defects-widget/repeat-defects-widget';

describe(RepeatDefectsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRepeatDefects({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(incidentMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRepeatDefects({ label: 'In a tab' });

    await screen.findAllByText(incidentMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Repeat defects' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRepeatDefects({
      seed: { incidents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing keeps coming back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRepeatDefects({ seed: { incidents: [] } });

    const words = await screen.findByText('Nothing keeps coming back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRepeatDefects({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRepeatDefects();

    expect(
      (await screen.findAllByText(incidentMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountRepeatDefects({
    seed = {
      incidents: incidentMother.list(4, {
        status: 'working',
        startedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NonconformitiesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNonconformitiesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(IncidentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RepeatDefectsWidget);
    return repository;
  }
});
