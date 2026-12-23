import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePartsOnVanFakes } from '@marketplace/field-service/parts-on-van/testing';
import { TransferPartsPage } from '../transfer-parts-page/transfer-parts-page';

describe(TransferPartsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'From van': 'Harbour',
      'To van': 'Harbour',
      Part: 'Harbour',
      'How many': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Transfer' }),
    );

    expect(await screen.findByText('The transfer is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/parts-on-van/transfer-parts' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Transfer' }),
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
      'From van': 'Harbour',
      'To van': 'Harbour',
      Part: 'Harbour',
      'How many': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Transfer' }),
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
        providePartsOnVanFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TransferPartsPage);
    return api;
  }
});
