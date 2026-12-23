import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCustomsPapersFakes } from '@marketplace/shipping-desk/customs-papers/testing';
import { AddCommodityCodesPage } from '../add-commodity-codes-page/add-commodity-codes-page';

describe(AddCommodityCodesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Item number': 'Harbour',
      'Commodity code': 'Harbour',
      'Country of origin': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the codes' }),
    );

    expect(
      await screen.findByText('The codes are saved for these goods.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/customs-papers/add-commodity-codes' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the codes' }),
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
      'Item number': 'Harbour',
      'Commodity code': 'Harbour',
      'Country of origin': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the codes' }),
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
        provideCustomsPapersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddCommodityCodesPage);
    return api;
  }
});
