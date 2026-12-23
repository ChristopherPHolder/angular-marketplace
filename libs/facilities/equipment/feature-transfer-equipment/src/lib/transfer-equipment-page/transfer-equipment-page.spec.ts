import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEquipmentFakes } from '@marketplace/facilities/equipment/testing';
import { TransferEquipmentPage } from '../transfer-equipment-page/transfer-equipment-page';

describe(TransferEquipmentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Equipment tag': 'Harbour', 'New location': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the move' }),
    );

    expect(
      await screen.findByText('The new place is recorded.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/equipment/transfer-equipment' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the move' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Equipment tag': 'Harbour', 'New location': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the move' }),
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
        provideEquipmentFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TransferEquipmentPage);
    return api;
  }
});
