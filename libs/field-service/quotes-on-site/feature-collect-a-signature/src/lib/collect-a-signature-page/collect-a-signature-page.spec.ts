import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideQuotesOnSiteFakes } from '@marketplace/field-service/quotes-on-site/testing';
import { CollectASignaturePage } from '../collect-a-signature-page/collect-a-signature-page';

describe(CollectASignaturePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Quote title': 'Harbour',
      'Signed by': 'Harbour',
      'Agrees to the price': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm' }),
    );

    expect(
      await screen.findByText('The acceptance is recorded.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/quotes-on-site/collect-a-signature' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm' }),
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
      'Quote title': 'Harbour',
      'Signed by': 'Harbour',
      'Agrees to the price': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm' }),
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
        provideQuotesOnSiteFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CollectASignaturePage);
    return api;
  }
});
