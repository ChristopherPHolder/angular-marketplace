import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideLifecycleFakes } from '@marketplace/catalog-ops/lifecycle/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { AnnounceASuccessorPage } from '../announce-a-successor-page/announce-a-successor-page';

describe(AnnounceASuccessorPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Old product number': 'Harbour',
      'New product number': 'Harbour',
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Announce it' }),
    );

    expect(
      await screen.findByText('Buyers of the old product are told.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/lifecycle/announce-a-successor' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Announce it' }),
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
      'Old product number': 'Harbour',
      'New product number': 'Harbour',
      From: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Announce it' }),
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
        provideLifecycleFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AnnounceASuccessorPage);
    return api;
  }
});
