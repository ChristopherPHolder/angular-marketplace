import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCounterfeitsFakes } from '@marketplace/trust-safety/counterfeits/testing';
import { ReportAFakePage } from '../report-a-fake-page/report-a-fake-page';

describe(ReportAFakePage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Listing' });
    await fillInForm({
      'Address of the listing': 'https://harbour.example/file',
      'Brand copied': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'How you know' });
    await fillInForm({
      'What gives it away': 'Close to the water, if possible',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
    );

    expect(
      await screen.findByText(
        'Thank you. We check the listing and tell you the result.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'trust-safety/counterfeits/report-a-fake',
          about: 'demo:4',
        },
      },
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
    await screen.findByRole('heading', { name: 'Listing' });
    await fillInForm({
      'Address of the listing': 'https://harbour.example/file',
      'Brand copied': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'How you know' });
    await fillInForm({
      'What gives it away': 'Close to the water, if possible',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Listing' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Listing' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Listing' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Listing' });
    await fillInForm({
      'Address of the listing': 'https://harbour.example/file',
      'Brand copied': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'How you know' });
    await fillInForm({
      'What gives it away': 'Close to the water, if possible',
      'E-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report it' }),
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
        provideCounterfeitsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReportAFakePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
