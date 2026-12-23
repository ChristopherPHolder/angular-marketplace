import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideResponsibilityFakes } from '@marketplace/company-site/responsibility/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { FootprintCalculatorPage } from '../footprint-calculator-page/footprint-calculator-page';

describe(FootprintCalculatorPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Your purchase' });
    await fillInForm({
      'Kind of thing': 'Furniture',
      'Distance in kilometres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Where to' });
    await fillInForm({ 'Your email': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Work it out' }),
    );

    expect(
      await screen.findByText('We send you the result by email.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'company-site/responsibility/footprint-calculator' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Your purchase' });
    await fillInForm({
      'Kind of thing': 'Furniture',
      'Distance in kilometres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Where to' });
    await fillInForm({ 'Your email': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Your purchase' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change Your purchase' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'Your purchase' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Your purchase' });
    await fillInForm({
      'Kind of thing': 'Furniture',
      'Distance in kilometres': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Where to' });
    await fillInForm({ 'Your email': 'ada@harbour.example' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Work it out' }),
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
        provideResponsibilityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(FootprintCalculatorPage);
    return api;
  }
});
