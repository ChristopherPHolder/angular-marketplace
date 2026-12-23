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
  AccessReviewsSeed,
  provideAccessReviewsFakes,
} from '@marketplace/identity/access-reviews/testing';
import { RiskyGrantsWidget } from '../risky-grants-widget/risky-grants-widget';

describe(RiskyGrantsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRiskyGrants({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(roleMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRiskyGrants({ label: 'In a tab' });

    await screen.findAllByText(roleMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Risky grants' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRiskyGrants({ seed: { roles: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No risky grant');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRiskyGrants({ seed: { roles: [] } });

    const words = await screen.findByText('No risky grant');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRiskyGrants({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRiskyGrants();

    expect(
      (await screen.findAllByText(roleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRiskyGrants({
    seed = { roles: roleMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccessReviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccessReviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RoleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RiskyGrantsWidget);
    return repository;
  }
});
