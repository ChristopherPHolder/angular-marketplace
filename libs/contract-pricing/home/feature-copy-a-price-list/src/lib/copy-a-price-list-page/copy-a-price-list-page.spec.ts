import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHomeFakes } from '@marketplace/contract-pricing/home/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CopyAPriceListPage } from '../copy-a-price-list-page/copy-a-price-list-page';

describe(CopyAPriceListPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'List to copy': 'Harbour',
      'New name': 'Harbour',
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Copy it' }),
    );

    expect(
      await screen.findByText('The copy is ready to adjust.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/home/copy-a-price-list' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Copy it' }),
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
      'List to copy': 'Harbour',
      'New name': 'Harbour',
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Copy it' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CopyAPriceListPage);
    return api;
  }
});
