import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideApplicationsFakes } from '@marketplace/wholesale/applications/testing';
import { ApplyAsADealerPage } from '../apply-as-a-dealer-page/apply-as-a-dealer-page';

describe(ApplyAsADealerPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Your business' });
    await fillInForm({ 'Company name': 'Harbour', 'Tax number': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What you want to sell' });
    await fillInForm({ 'Product groups': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Contact' });
    await fillInForm({
      'Your name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send my application' }),
    );

    expect(
      await screen.findByText(
        'Your application is with us. We answer within a week.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'wholesale/applications/apply-as-a-dealer' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Your business' });
    await fillInForm({ 'Company name': 'Harbour', 'Tax number': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What you want to sell' });
    await fillInForm({ 'Product groups': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Contact' });
    await fillInForm({
      'Your name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Your business' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change Your business' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'Your business' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Your business' });
    await fillInForm({ 'Company name': 'Harbour', 'Tax number': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What you want to sell' });
    await fillInForm({ 'Product groups': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Contact' });
    await fillInForm({
      'Your name': 'Harbour',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send my application' }),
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
        provideApplicationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApplyAsADealerPage);
    return api;
  }
});
