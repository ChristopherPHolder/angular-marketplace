import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { PrinciplesOptions } from '../principles-options';
import { PrinciplesWidget } from './principles-widget';

const SLOW = {
  title: 'Slow is fine',
  text: 'Haste breaks things.',
  does: 'We wait for the tide.',
  never: 'We never sail at night.',
};

describe(PrinciplesWidget, () => {
  it('says what follows from a principle, and what it rules out', async () => {
    mountPrinciples({ principles: [SLOW] });

    const principle = (await screen.findByText('Slow is fine')).closest(
      'details',
    ) as HTMLElement;
    expect(principle).toHaveProperty('open', true);
    expect(
      within(principle).getByText('We never sail at night.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('opens one at a time', async () => {
    mountPrinciples({
      principles: [SLOW, { ...SLOW, title: 'Dry is better' }],
    });
    await screen.findByText('Dry is better');

    const [first, second] = screen.getAllByRole('group');
    expect(first).toHaveProperty('open', true);
    expect(second).toHaveProperty('open', false);
    expect(first.getAttribute('name')).toBe(second.getAttribute('name'));
  });

  function mountPrinciples(options: Partial<PrinciplesOptions>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater' }),
        provideWidget({ options: { ...options } }),
      ],
    });
    TestBed.createComponent(PrinciplesWidget);
  }
});
