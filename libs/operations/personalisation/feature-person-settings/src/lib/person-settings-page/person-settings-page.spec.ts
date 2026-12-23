import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { PersonSettingsPage } from './person-settings-page';

describe(PersonSettingsPage, () => {
  it('says where each value comes from', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'sneakers' }),
        provideApiClientFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideLanguagesFake({}),
        provideRouter([{ path: '**', children: [] }]),
        providePermissionsFake('operations.personalisation.view'),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/sneakers/personal/operator/people/demo%3A2',
      {
        market: { display: { density: 'comfortable' } },
        groups: [
          {
            id: 'trade',
            label: 'Trade',
            values: { display: { density: 'compact' } },
          },
        ],
        person: {},
      },
    );
    TestBed.createComponent(PersonSettingsPage, {
      bindings: [inputBinding('id', () => 'demo:2')],
    });

    expect((await screen.findByText(/group:trade/)).textContent).toContain(
      '"compact"',
    );
  });
});
