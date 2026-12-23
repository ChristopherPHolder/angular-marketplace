import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  OrganizationsSeed,
  provideOrganizationsFakes,
} from '@marketplace/account/organizations/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { CompanySwitcherWidget } from '../company-switcher-widget/company-switcher-widget';

describe(CompanySwitcherWidget, () => {
  it('hands over what the page is about', async () => {
    mountCompanySwitcher();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Switch company' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([{ name: 'company.switch', params: {} }]);
  });

  it('isn’t there when nobody can do it', async () => {
    mountCompanySwitcher();
    await screen.findByRole('button', { name: 'Switch company' });

    TestBed.inject(ActionsFake).setUnavailable('company.switch');

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });

  it('says what matters', async () => {
    mountCompanySwitcher();

    expect(
      (await screen.findAllByRole('button', { name: 'Switch company' })).length,
    ).toBeGreaterThan(0);
  });

  function mountCompanySwitcher({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: OrganizationsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOrganizationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideActionsFake(),
      ],
    });
    TestBed.createComponent(CompanySwitcherWidget);
  }
});
