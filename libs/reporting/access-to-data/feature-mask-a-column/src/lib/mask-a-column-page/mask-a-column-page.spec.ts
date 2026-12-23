import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAccessToDataFakes } from '@marketplace/reporting/access-to-data/testing';
import { MaskAColumnPage } from '../mask-a-column-page/mask-a-column-page';

describe(MaskAColumnPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Dataset: 'Harbour',
      'Column name': 'Harbour',
      'Mask as': 'Hidden',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mask it' }),
    );

    expect(
      await screen.findByText(
        'The column is hidden from those without clearance.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'reporting/access-to-data/mask-a-column' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mask it' }),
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
      Dataset: 'Harbour',
      'Column name': 'Harbour',
      'Mask as': 'Hidden',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mask it' }),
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
        provideAccessToDataFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MaskAColumnPage);
    return api;
  }
});
