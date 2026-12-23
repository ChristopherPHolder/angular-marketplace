import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideRelatedItemsFakes } from '@marketplace/product-data/related-items/testing';
import { RelatedItemsRow } from '../read-related-items';
import { RelatedItemsPage } from '../related-items-page/related-items-page';

describe(RelatedItemsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'Comet 3' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Orrin workbench' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'Comet 3' });

    await userEvent.type(screen.getByRole('searchbox'), 'Orrin workbench');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'Comet 3' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'Orrin workbench' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Comet 3' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'Comet 3' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Comet 3' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'Comet 3' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Comet 3: Shown' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', shown: false }, {}, {}] } },
      ]);
  });

  const PATH =
    'markets/wheels/settings/product-data/related-items/related-items';
  const ROWS: readonly RelatedItemsRow[] = [
    {
      id: 'row-1',
      item: 'Comet 3',
      goes: 'Comet 3 charger',
      relation: 'Accessory',
      shown: true,
    },
    {
      id: 'row-2',
      item: 'Orrin workbench',
      goes: 'Orrin vice',
      relation: 'Accessory',
      shown: true,
    },
    {
      id: 'row-3',
      item: 'Harbour lamp',
      goes: 'Harbour lamp mini',
      relation: 'Alternative',
      shown: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideRelatedItemsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(RelatedItemsPage);
    return api;
  }
});
