import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideInsurerPartnersFakes } from '@marketplace/insurance/insurer-partners/testing';
import { AgreeACommissionPage } from '../agree-a-commission-page/agree-a-commission-page';

describe(AgreeACommissionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Insurer name': 'Harbour',
      'Rate in percent': 5,
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
    );

    expect(
      await screen.findByText('The rate applies to new covers.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/insurer-partners/agree-a-commission' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
      'Insurer name': 'Harbour',
      'Rate in percent': 5,
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
        provideInsurerPartnersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AgreeACommissionPage);
    return api;
  }
});
