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
  ResourcesSeed,
  provideResourcesFakes,
} from '@marketplace/projects/resources/testing';
import { UpcomingLeaveWidget } from '../upcoming-leave-widget/upcoming-leave-widget';

describe(UpcomingLeaveWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUpcomingLeave({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountUpcomingLeave({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Not yet joined' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUpcomingLeave({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Everybody is here');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUpcomingLeave({ seed: { users: [] } });

    const words = await screen.findByText('Everybody is here');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUpcomingLeave({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUpcomingLeave();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUpcomingLeave({
    seed = { users: userMother.list(4, { status: 'invited' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ResourcesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResourcesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UpcomingLeaveWidget);
    return repository;
  }
});
