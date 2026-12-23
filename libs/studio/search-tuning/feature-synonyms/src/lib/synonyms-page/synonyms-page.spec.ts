import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSearchTuningFakes } from '@marketplace/studio/search-tuning/testing';
import { SynonymsRow } from '../read-synonyms';
import { SynonymsPage } from '../synonyms-page/synonyms-page';

describe(SynonymsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'sofa' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'bike' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'sofa' });

    await userEvent.type(screen.getByRole('searchbox'), 'bike');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'sofa' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'bike' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove sofa' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'sofa' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove sofa' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'sofa' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'sofa: Both ways' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', bothWays: false }, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/studio/search-tuning/synonyms';
  const ROWS: readonly SynonymsRow[] = [
    {
      id: 'row-1',
      word: 'sofa',
      alsoFinds: 'couch, settee',
      bothWays: true,
    },
    {
      id: 'row-2',
      word: 'bike',
      alsoFinds: 'bicycle, e-bike',
      bothWays: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideSearchTuningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(SynonymsPage);
    return api;
  }
});
