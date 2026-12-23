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
import { OverbookedWidget } from '../overbooked-widget/overbooked-widget';

describe(OverbookedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOverbooked({ options: { count: 2 } });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(screen.queryByText(userMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOverbooked({ label: 'In a tab' });

    await screen.findAllByText(userMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'People with a full plate' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOverbooked({ seed: { users: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody is overbooked');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverbooked({ seed: { users: [] } });

    const words = await screen.findByText('Nobody is overbooked');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverbooked({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverbooked();

    expect(
      (await screen.findAllByText(userMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOverbooked({
    seed = { users: userMother.list(4, { status: 'active' }) },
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
    TestBed.createComponent(OverbookedWidget);
    return repository;
  }
});
