import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { GroupsPage } from './groups-page';

const PATH = 'markets/sneakers/personal/operator';

describe(GroupsPage, () => {
  it('lists the groups and adds one with an id of its name', async () => {
    const api = open('operations.personalisation.manage');
    await screen.findByRole('link', { name: 'Trade' });

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Name of a new group' }),
      'Club members',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add group' }));

    await expect
      .poll(() => api.writes[0]?.path)
      .toBe(`${PATH}/groups/club-members`);
  });

  it('offers no changes to somebody who only looks', async () => {
    open('operations.personalisation.view');
    await screen.findByRole('link', { name: 'Trade' });

    expect(screen.queryByRole('button', { name: 'Add group' })).toBeNull();
  });

  function open(permission: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'sneakers' }),
        provideApiClientFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideLanguagesFake({}),
        provideRouter([{ path: '**', children: [] }]),
        providePermissionsFake(permission),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(PATH, {
      market: {},
      groups: [{ id: 'trade', label: 'Trade', members: [], values: {} }],
      people: [],
    });
    api.onPut(`${PATH}/groups/club-members`, undefined);
    TestBed.createComponent(GroupsPage);
    return api;
  }
});
