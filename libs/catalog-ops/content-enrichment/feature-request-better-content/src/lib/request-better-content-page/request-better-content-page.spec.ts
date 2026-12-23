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
import { RequestBetterContentPage } from '../request-better-content-page/request-better-content-page';

describe(RequestBetterContentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product numbers, one per line': 'Close to the water, if possible',
      'What needs work?': 'Title',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
    );

    expect(await screen.findByText('The job is queued.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'catalog-ops/content-enrichment/request-better-content' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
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
      'Product numbers, one per line': 'Close to the water, if possible',
      'What needs work?': 'Title',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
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
    TestBed.createComponent(RequestBetterContentPage);
    return api;
  }
});
