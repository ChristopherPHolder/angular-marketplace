import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideContentEnrichmentFakes } from '@marketplace/catalog-ops/content-enrichment/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ReviewSuggestedTextPage } from '../review-suggested-text-page/review-suggested-text-page';

describe(ReviewSuggestedTextPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Product number': 'Harbour', Verdict: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save review' }),
    );

    expect(
      await screen.findByText('Saved. Accepted text goes live.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'catalog-ops/content-enrichment/review-suggested-text' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save review' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Product number': 'Harbour', Verdict: 'Accept' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save review' }),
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
        provideContentEnrichmentFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReviewSuggestedTextPage);
    return api;
  }
});
