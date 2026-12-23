import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePremiumsFakes } from '@marketplace/insurance/premiums/testing';
import { ArrangeInstalmentsPage } from '../arrange-instalments-page/arrange-instalments-page';

describe(ArrangeInstalmentsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Cover number': 'Harbour',
      Instalments: 5,
      'First payment': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Arrange them' }),
    );

    expect(
      await screen.findByText('The plan is set up and confirmed by mail.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/premiums/arrange-instalments' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Arrange them' }),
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
      'Cover number': 'Harbour',
      Instalments: 5,
      'First payment': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Arrange them' }),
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
        providePremiumsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ArrangeInstalmentsPage);
    return api;
  }
});
