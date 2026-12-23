import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSizingLocalizationFakes } from '@marketplace/cross-border/sizing-localization/testing';
import { TestAConversionPage } from '../test-a-conversion-page/test-a-conversion-page';

describe(TestAConversionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Category: 'Harbour',
      'Size entered': 'Harbour',
      'Shopper’s country': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Test it' }),
    );

    expect(
      await screen.findByText('This is what a buyer would see.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'cross-border/sizing-localization/test-a-conversion' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Test it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Category: 'Harbour',
      'Size entered': 'Harbour',
      'Shopper’s country': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Test it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideSizingLocalizationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TestAConversionPage);
    return api;
  }
});
