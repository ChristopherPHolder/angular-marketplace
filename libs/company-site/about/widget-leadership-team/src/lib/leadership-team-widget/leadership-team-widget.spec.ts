import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { LeadershipTeamWidget } from './leadership-team-widget';

const LEADERS = [
  {
    name: 'Ada Helm',
    role: 'Captain',
    group: 'Bridge',
    about: 'Steers.',
    since: '2019',
    topics: ['Routes'],
  },
  { name: 'Bo Kedge', role: 'Anchors', group: 'Deck', about: 'Holds.' },
  { name: 'Cy Mast', role: 'Sails', group: 'Deck', about: 'Climbs.' },
];

describe(LeadershipTeamWidget, () => {
  it('tells more about somebody, and goes on to the next', async () => {
    mountTeam();

    await userEvent.click(
      await screen.findByRole('button', { name: /Ada Helm/ }),
    );

    const dialog = await screen.findByRole('dialog', { name: 'Ada Helm' });
    expect(within(dialog).getByText('since 2019')).toBeInstanceOf(HTMLElement);
    expect(within(dialog).getByText('Routes')).toBeInstanceOf(HTMLElement);

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Next: Bo Kedge' }),
    );

    expect(await screen.findByText('Holds.')).toBeInstanceOf(HTMLElement);
  });

  it('shows one group at a time', async () => {
    mountTeam();

    await userEvent.click(await screen.findByRole('radio', { name: 'Deck' }));

    await expect.poll(readNames).toEqual(['Bo Kedge', 'Cy Mast']);
  });

  it('asks for no group when there is only one', async () => {
    mountTeam(LEADERS.slice(1));

    await screen.findByRole('button', { name: /Bo Kedge/ });
    expect(screen.queryByRole('radio')).toBeNull();
  });

  const readNames = () =>
    screen
      .getAllByRole('listitem')
      .map((one) => one.querySelector('strong')?.textContent);

  function mountTeam(leaders = LEADERS) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater' }),
        provideWidget({ options: { leaders } }),
      ],
    });
    TestBed.createComponent(LeadershipTeamWidget);
  }
});
