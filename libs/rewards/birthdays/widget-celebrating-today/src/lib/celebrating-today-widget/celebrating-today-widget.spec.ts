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
  BirthdaysSeed,
  provideBirthdaysFakes,
} from '@marketplace/rewards/birthdays/testing';
import { CelebratingTodayWidget } from '../celebrating-today-widget/celebrating-today-widget';

describe(CelebratingTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCelebratingToday({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCelebratingToday({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Celebrating' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCelebratingToday({
      seed: { users: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody celebrates today');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCelebratingToday({ seed: { users: [] } });

    const words = await screen.findByText('Nobody celebrates today');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCelebratingToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCelebratingToday();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCelebratingToday({
    seed = { users: userMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BirthdaysSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBirthdaysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CelebratingTodayWidget);
    return repository;
  }
});
