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
  MembersSeed,
  provideMembersFakes,
} from '@marketplace/organization/members/testing';
import { MyColleaguesWidget } from '../my-colleagues-widget/my-colleagues-widget';

describe(MyColleaguesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountMyColleagues({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You are the only one here');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyColleagues({ seed: { users: [] } });

    const words = await screen.findByText('You are the only one here');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyColleagues({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyColleagues();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMyColleagues({
    seed = { users: userMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MembersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMembersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyColleaguesWidget);
    return repository;
  }
});
