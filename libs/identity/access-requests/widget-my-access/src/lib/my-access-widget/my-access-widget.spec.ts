import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import {
  AccessRequestsSeed,
  provideAccessRequestsFakes,
} from '@marketplace/identity/access-requests/testing';
import { MyAccessWidget } from '../my-access-widget/my-access-widget';

describe(MyAccessWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMyAccess({ options: { count: 2 } });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(screen.queryByText(roleMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountMyAccess({ label: 'In a tab' });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Roles you can ask for' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMyAccess({ seed: { roles: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no roles');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyAccess({ seed: { roles: [] } });

    const words = await screen.findByText('There are no roles');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyAccess({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountMyAccess();

    expect(
      (await screen.findAllByText(roleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountMyAccess({
    seed = { roles: roleMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccessRequestsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccessRequestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RoleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyAccessWidget);
    return repository;
  }
});
