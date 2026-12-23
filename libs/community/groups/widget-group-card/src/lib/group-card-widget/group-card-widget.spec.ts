import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  GroupsSeed,
  provideGroupsFakes,
} from '@marketplace/community/groups/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { GroupCardWidget } from '../group-card-widget/group-card-widget';

const user = userMother.build({ id: 'demo:1', status: 'active' });

describe(GroupCardWidget, () => {
  it('leads to all about it', async () => {
    mountGroupCard();

    const link = await screen.findByRole('link', { name: 'See all groups' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/community/groups');
  });

  it('disappears when there is nothing to show', async () => {
    mountGroupCard({ seed: { users: [] } });

    const words = await screen.findByText('Nobody has joined yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGroupCard({ seed: { users: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody has joined yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGroupCard({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountGroupCard();

    expect(
      (await screen.findAllByText(userTitle(user))).length,
    ).toBeGreaterThan(0);
  });

  function mountGroupCard({
    seed = { users: [user] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GroupsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGroupsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(UserRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GroupCardWidget);
    return repository;
  }
});
