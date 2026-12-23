import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import {
  KeysAndBadgesSeed,
  provideKeysAndBadgesFakes,
} from '@marketplace/facilities/keys-and-badges/testing';
import { VisitorsTodayWidget } from '../visitors-today-widget/visitors-today-widget';

describe(VisitorsTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountVisitorsToday({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountVisitorsToday({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Holders today' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountVisitorsToday({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody holds a badge');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVisitorsToday({ seed: { users: [] } });

    const words = await screen.findByText('Nobody holds a badge');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVisitorsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountVisitorsToday();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountVisitorsToday({
    seed = { users: userMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: KeysAndBadgesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideKeysAndBadgesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VisitorsTodayWidget);
    return repository;
  }
});
