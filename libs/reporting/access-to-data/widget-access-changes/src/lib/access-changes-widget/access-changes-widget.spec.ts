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
  AccessToDataSeed,
  provideAccessToDataFakes,
} from '@marketplace/reporting/access-to-data/testing';
import { AccessChangesWidget } from '../access-changes-widget/access-changes-widget';

describe(AccessChangesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAccessChanges({ options: { count: 2 } });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(screen.queryByText(roleMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountAccessChanges({ label: 'In a tab' });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Access changes' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAccessChanges({ seed: { roles: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is changing');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAccessChanges({ seed: { roles: [] } });

    const words = await screen.findByText('Nothing is changing');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAccessChanges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAccessChanges();

    expect(
      (await screen.findAllByText(roleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountAccessChanges({
    seed = { roles: roleMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccessToDataSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccessToDataFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RoleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AccessChangesWidget);
    return repository;
  }
});
