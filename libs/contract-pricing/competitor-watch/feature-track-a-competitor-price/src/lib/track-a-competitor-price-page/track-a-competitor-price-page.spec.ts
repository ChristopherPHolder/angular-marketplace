import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCompetitorWatchFakes } from '@marketplace/contract-pricing/competitor-watch/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { TrackACompetitorPricePage } from '../track-a-competitor-price-page/track-a-competitor-price-page';

describe(TrackACompetitorPricePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Your product number': 'Harbour',
      'Link to their offer': 'https://harbour.example/file',
      'Shop name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start tracking' }),
    );

    expect(
      await screen.findByText('Tracking. The first check is today.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/competitor-watch/track-a-competitor-price',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start tracking' }),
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
      'Your product number': 'Harbour',
      'Link to their offer': 'https://harbour.example/file',
      'Shop name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start tracking' }),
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
        provideCompetitorWatchFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TrackACompetitorPricePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
