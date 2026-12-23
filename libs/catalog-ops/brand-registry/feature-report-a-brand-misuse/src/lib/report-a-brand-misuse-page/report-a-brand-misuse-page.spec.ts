import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideBrandRegistryFakes } from '@marketplace/catalog-ops/brand-registry/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ReportABrandMisusePage } from '../report-a-brand-misuse-page/report-a-brand-misuse-page';

describe(ReportABrandMisusePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Brand name': 'Harbour',
      'Link to the listing': 'https://harbour.example/file',
      Kind: 'Fake product',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the report' }),
    );

    expect(
      await screen.findByText('Received. We look at it within a day.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/brand-registry/report-a-brand-misuse' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the report' }),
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
      'Brand name': 'Harbour',
      'Link to the listing': 'https://harbour.example/file',
      Kind: 'Fake product',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the report' }),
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
        provideBrandRegistryFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReportABrandMisusePage);
    return api;
  }
});
