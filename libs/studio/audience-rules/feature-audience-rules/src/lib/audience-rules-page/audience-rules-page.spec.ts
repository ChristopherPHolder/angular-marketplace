import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideAudienceRulesFakes } from '@marketplace/studio/audience-rules/testing';
import { AudienceRulesPage } from '../audience-rules-page/audience-rules-page';
import { AudienceRulesRow } from '../read-audience-rules';

describe(AudienceRulesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'New here' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'Loyal' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'New here' });

    await userEvent.type(screen.getByRole('searchbox'), 'Loyal');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'New here' }))
      .toBeNull();
    expect(screen.getByRole('rowheader', { name: 'Loyal' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'People' }),
    );

    await expect
      .poll(() =>
        screen
          .getAllByRole('rowheader')
          .map((cell) => cell.textContent?.trim()),
      )
      .toEqual(['Sellers without a sale', 'New here', 'Loyal']);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove New here' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'New here' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove New here' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: 'New here' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH = 'markets/wheels/settings/studio/audience-rules/audience-rules';
  const ROWS: readonly AudienceRulesRow[] = [
    {
      id: 'row-1',
      group: 'New here',
      who: 'Joined in the last week',
      people: 1240,
    },
    {
      id: 'row-2',
      group: 'Loyal',
      who: 'Five orders or more',
      people: 3810,
    },
    {
      id: 'row-3',
      group: 'Sellers without a sale',
      who: 'Listed something, sold nothing',
      people: 212,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideAudienceRulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(AudienceRulesPage);
    return api;
  }
});
