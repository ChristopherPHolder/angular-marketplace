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
  SessionsSeed,
  provideSessionsFakes,
} from '@marketplace/identity/sessions/testing';
import { LongSessionsWidget } from '../long-sessions-widget/long-sessions-widget';

describe(LongSessionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLongSessions({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(userMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLongSessions({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Long sessions' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLongSessions({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No long session');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLongSessions({ seed: { users: [] } });

    const words = await screen.findByText('No long session');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLongSessions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLongSessions();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountLongSessions({
    seed = {
      users: userMother.list(4, { lastSeenAt: '2026-03-02T10:00:00Z' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SessionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSessionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LongSessionsWidget);
    return repository;
  }
});
