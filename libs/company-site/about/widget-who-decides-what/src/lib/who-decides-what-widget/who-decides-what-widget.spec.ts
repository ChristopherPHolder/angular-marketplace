import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WhoDecidesWhatWidget } from './who-decides-what-widget';

const UNITS = [
  { name: 'Bridge', lead: 'Ada Helm', decides: 'Where we sail' },
  { name: 'Deck', decides: 'Which sail', under: 'Bridge' },
  { name: 'Galley', decides: 'What we eat', under: 'Bridge' },
  { name: 'Ropes', decides: 'Which knot', under: 'Deck' },
];

describe(WhoDecidesWhatWidget, () => {
  it('puts everybody below whom they answer to', async () => {
    mountChart();

    await screen.findByRole('heading', { name: 'Bridge' });
    const [below, belowDeck] = screen.getAllByRole('list');
    expect(readNames(below)).toEqual(['Deck', 'Ropes', 'Galley']);
    expect(readNames(belowDeck)).toEqual(['Ropes']);
  });

  it('closes a group, and shows who is in it again', async () => {
    mountChart();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Hide 1 below Deck' }),
    );
    await expect.poll(() => screen.queryByText('Which knot')).toBeNull();

    await userEvent.click(
      screen.getByRole('button', { name: 'Show 1 below Deck' }),
    );
    expect(await screen.findByText('Which knot')).toBeInstanceOf(HTMLElement);
  });

  const readNames = (list: HTMLElement) =>
    within(list)
      .getAllByRole('heading')
      .map((heading) => heading.textContent);

  function mountChart() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater' }),
        provideWidget({ options: { units: UNITS } }),
      ],
    });
    TestBed.createComponent(WhoDecidesWhatWidget);
  }
});
