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
import { provideListingQualityFakes } from '@marketplace/seller-success/listing-quality/testing';
import { RewriteTitlesInBulkPage } from '../rewrite-titles-in-bulk-page/rewrite-titles-in-bulk-page';

describe(RewriteTitlesInBulkPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Which listings?': 'All live',
      'Title pattern': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Preview titles' }),
    );

    expect(
      await screen.findByText('Your preview is being prepared.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'seller-success/listing-quality/rewrite-titles-in-bulk',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Preview titles' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Which listings?': 'All live',
      'Title pattern': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Preview titles' }),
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
        provideListingQualityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RewriteTitlesInBulkPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
