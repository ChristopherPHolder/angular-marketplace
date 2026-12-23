import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideTiersFakes } from '@marketplace/contract-pricing/tiers/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { DefineVolumeTiersPage } from '../define-volume-tiers-page/define-volume-tiers-page';

describe(DefineVolumeTiersPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product number': 'Harbour',
      'First step quantity': 5,
      'First step price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the tiers' }),
    );

    expect(
      await screen.findByText('The tiers apply from the start date.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/tiers/define-volume-tiers' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the tiers' }),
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
      'Product number': 'Harbour',
      'First step quantity': 5,
      'First step price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the tiers' }),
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
        provideTiersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DefineVolumeTiersPage);
    return api;
  }
});
