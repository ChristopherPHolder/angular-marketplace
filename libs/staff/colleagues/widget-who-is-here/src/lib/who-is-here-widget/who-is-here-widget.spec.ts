import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import {
  ColleaguesSeed,
  provideColleaguesFakes,
} from '@marketplace/staff/colleagues/testing';
import { WhoIsHereWidget } from '../who-is-here-widget/who-is-here-widget';

describe(WhoIsHereWidget, () => {
  it('names the groups and what they come to', async () => {
    mountWhoIsHere();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountWhoIsHere({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountWhoIsHere({ seed: { shifts: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody has a shift');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWhoIsHere({ seed: { shifts: [] } });

    const words = await screen.findByText('Nobody has a shift');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWhoIsHere({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWhoIsHere({
    seed = { shifts: shiftMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ColleaguesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideColleaguesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ShiftRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WhoIsHereWidget);
    return repository;
  }
});
