import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { AttributesPage } from './attributes-page';

describe(AttributesPage, () => {
  it('shows where kinds disagree, and lets one of them win', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('checkbox', {
        name: 'Only where kinds disagree (1)',
      }),
    );
    expect(screen.queryByText('Color')).toBeNull();
    await userEvent.click(screen.getByText('2 kinds ask it in different ways'));
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask it everywhere like Boots' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );

    await expect
      .poll(
        () =>
          TestBed.inject(StudioBackendFake).saved.catalog?.['sneaker']
            .attributes[0].options,
      )
      .toEqual(['44', '45']);
  });

  it('finds a question by its words', async () => {
    openPage();

    await userEvent.type(
      await screen.findByRole('searchbox', { name: 'Search the questions' }),
      'siz',
    );

    expect(screen.getByText('Size')).toBeTruthy();
    expect(screen.queryByText('Color')).toBeNull();
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: {
            catalog: {
              boot: {
                label: 'Boots',
                attributes: [
                  {
                    name: 'size',
                    label: 'Size',
                    type: 'size',
                    options: ['44', '45'],
                    filter: 'list',
                    required: true,
                  },
                ],
              },
            },
          },
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(AttributesPage);
  }
});
