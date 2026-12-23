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
import { provideSplitsFakes } from '@marketplace/fulfilment/splits/testing';
import { MergeParcelsPage } from '../merge-parcels-page/merge-parcels-page';

describe(MergeParcelsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Tracking numbers': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
    );

    expect(await screen.findByText('They leave as one parcel.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'fulfilment/splits/merge-parcels', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Tracking numbers': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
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
        provideSplitsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MergeParcelsPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
