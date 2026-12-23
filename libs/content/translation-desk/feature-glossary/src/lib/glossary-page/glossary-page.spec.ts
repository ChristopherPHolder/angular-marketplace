import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideTranslationDeskFakes } from '@marketplace/content/translation-desk/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { GlossaryPage } from '../glossary-page/glossary-page';
import { GlossaryRow } from '../read-glossary';

describe(GlossaryPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Buyer protection' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Listing' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Buyer protection' });

    await userEvent.type(screen.getByRole('searchbox'), 'Listing');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Buyer protection' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Listing' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Buyer protection' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Buyer protection' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Buyer protection' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'Buyer protection' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/content/translation-desk/glossary';
  const ROWS: readonly GlossaryRow[] = [
    {
      id: 'row-1',
      term: 'Buyer protection',
      german: 'Käuferschutz',
      spanish: 'Protección del comprador',
      note: 'Always written out',
    },
    {
      id: 'row-2',
      term: 'Listing',
      german: 'Anzeige',
      spanish: 'Anuncio',
      note: 'Never call it a product',
    },
    {
      id: 'row-3',
      term: 'Escrow',
      german: 'Treuhand',
      spanish: 'Depósito en garantía',
      note: 'Explain it on first use',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideTranslationDeskFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(GlossaryPage);
    return api;
  }
});
