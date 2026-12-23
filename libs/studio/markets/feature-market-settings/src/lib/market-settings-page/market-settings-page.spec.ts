import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { MarketSettingsPage } from './market-settings-page';

describe(MarketSettingsPage, () => {
  it('asks every visitor again once the question changes', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideRouter([])],
    });
    TestBed.createComponent(MarketSettingsPage);

    await userEvent.click(
      await screen.findByRole('checkbox', { name: /Count what people use/ }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved)
      .toEqual({ consent: { purposes: ['suggestions'], version: 2 } });
  });

  it('changes what people get for their points', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: { modules: ['account/loyalty'] },
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(MarketSettingsPage);
    const months = await screen.findByRole('spinbutton', {
      name: /Points are lost after/,
    });

    await userEvent.clear(months);
    await userEvent.type(months, '6');
    await userEvent.click(
      screen.getByRole('button', { name: 'Keep these rules' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved)
      .toMatchObject({ loyalty: { validMonths: 6, pointsPerUnit: 1 } });
  });

  it('saves a new name, language and currency', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideRouter([])],
    });
    TestBed.createComponent(MarketSettingsPage);
    const name = await screen.findByRole('textbox', { name: 'Name' });

    await userEvent.clear(name);
    await userEvent.type(name, 'Sole Trade Wien{Tab}');
    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Language' }),
      'de',
    );
    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Money' }),
      'CHF',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(() => TestBed.inject(StudioBackendFake).saved)
      .toEqual({ name: 'Sole Trade Wien', language: 'de', currency: 'CHF' });
  });
});
