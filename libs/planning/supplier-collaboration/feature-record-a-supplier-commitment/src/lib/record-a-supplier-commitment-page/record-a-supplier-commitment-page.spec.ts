import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSupplierCollaborationFakes } from '@marketplace/planning/supplier-collaboration/testing';
import { RecordASupplierCommitmentPage } from '../record-a-supplier-commitment-page/record-a-supplier-commitment-page';

describe(RecordASupplierCommitmentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Committing supplier': 'Harbour',
      'Item promised': 'Harbour',
      'Units promised': 5,
      'By which date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
    );

    expect(
      await screen.findByText('The commitment is on record.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'planning/supplier-collaboration/record-a-supplier-commitment',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
      'Committing supplier': 'Harbour',
      'Item promised': 'Harbour',
      'Units promised': 5,
      'By which date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
        provideSupplierCollaborationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RecordASupplierCommitmentPage);
    return api;
  }
});
