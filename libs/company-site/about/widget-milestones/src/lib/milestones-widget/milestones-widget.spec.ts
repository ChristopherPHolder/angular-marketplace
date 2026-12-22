import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { MilestonesWidget } from './milestones-widget';

const MILESTONES = [
  { on: '2010', title: 'A rowing boat', text: 'It leaked.' },
  { on: '2014-05', title: 'A ferry', text: 'It was late.' },
  { on: '2014-06-02', title: '{company} sails', text: 'With everybody.' },
];

describe(MilestonesWidget, () => {
  it('shows one after the other, as exact as somebody knew it', async () => {
    mountMilestones();
    await screen.findByRole('heading', { name: 'A rowing boat' });
    expect(screen.getByRole('button', { name: 'Earlier' })).toHaveProperty(
      'disabled',
      true,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Later' }));

    expect(
      await screen.findByRole('heading', { name: 'A ferry' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('May 2014')).toBeInstanceOf(HTMLElement);
  });

  it('jumps to any moment on the ruler', async () => {
    mountMilestones();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'June 2, 2014, Tidewater sails',
      }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Tidewater sails' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('button', { name: 'Later' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  it('tells all of it at once as a chronicle', async () => {
    mountMilestones('chronicle');

    await screen.findByText('A rowing boat');
    expect(
      screen
        .getAllByRole('heading', { level: 3 })
        .map((one) => one.textContent),
    ).toEqual(['A rowing boat', 'A ferry', 'Tidewater sails']);
  });

  function mountMilestones(design?: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater', language: 'en-US' }),
        provideWidget({ design, options: { milestones: MILESTONES } }),
      ],
    });
    TestBed.createComponent(MilestonesWidget);
  }
});
