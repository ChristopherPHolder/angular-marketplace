import { inputBinding } from '@angular/core';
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
import { GroupPage } from './group-page';

const PATH = 'markets/sneakers/personal/operator';

describe(GroupPage, () => {
  it('saves who is in the group', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'sneakers' }),
        provideApiClientFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideLanguagesFake({}),
        provideRouter([{ path: '**', children: [] }]),
        providePermissionsFake('operations.personalisation.manage'),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(PATH, {
      market: {},
      groups: [
        { id: 'trade', label: 'Trade', members: ['demo:2'], values: {} },
      ],
      people: [],
    });
    api.onPut(`${PATH}/groups/trade`, undefined);
    TestBed.createComponent(GroupPage, {
      bindings: [inputBinding('id', () => 'trade')],
    });

    const members = await screen.findByRole('textbox', {
      name: 'People, one id per line',
    });
    await userEvent.type(members, '{End}{Enter}demo:1');
    await userEvent.click(screen.getByRole('button', { name: 'Save people' }));

    await expect
      .poll(() => api.writes[0]?.body)
      .toEqual({ label: 'Trade', members: ['demo:2', 'demo:1'] });
  });
});
