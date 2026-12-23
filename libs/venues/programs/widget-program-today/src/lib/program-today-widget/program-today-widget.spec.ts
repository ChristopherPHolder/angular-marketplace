import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import {
  ProgramsSeed,
  provideProgramsFakes,
} from '@marketplace/venues/programs/testing';
import { ProgramTodayWidget } from '../program-today-widget/program-today-widget';

describe(ProgramTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountProgramToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(venueEventMother.list(4).map((one) => one.title)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountProgramToday({ label: 'In a tab' });

    await screen.findAllByText(venueEventMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Coming up' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountProgramToday({
      seed: { venueEvents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountProgramToday({ seed: { venueEvents: [] } });

    const words = await screen.findByText('Nothing is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountProgramToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountProgramToday();

    expect(
      (await screen.findAllByText(venueEventMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountProgramToday({
    seed = {
      venueEvents: venueEventMother.list(4, {
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProgramsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProgramsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(VenueEventRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ProgramTodayWidget);
    return repository;
  }
});
