import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import {
  UnitsSeed,
  provideUnitsFakes,
} from '@marketplace/organization/units/testing';
import { UnitSwitcherWidget } from '../unit-switcher-widget/unit-switcher-widget';

describe(UnitSwitcherWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnitSwitcher({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is only one unit');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnitSwitcher({ seed: { companies: [] } });

    const words = await screen.findByText('There is only one unit');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnitSwitcher({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnitSwitcher();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnitSwitcher({
    seed = { companies: companyMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: UnitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideUnitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CompanyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnitSwitcherWidget);
    return repository;
  }
});
