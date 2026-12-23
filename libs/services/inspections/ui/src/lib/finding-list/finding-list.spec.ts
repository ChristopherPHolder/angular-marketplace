import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { FindingList } from './finding-list';

describe(FindingList, () => {
  it('starts with what comes first, and says what it costs', async () => {
    mountList();

    const [first] = await screen.findAllByRole('listitem');

    expect(first.textContent).toContain('Worn brake pads');
    expect(first.textContent).toContain('Repair it first');
    expect(first.textContent).toContain('€160');
  });

  it('marks the one somebody looks at, until they press it again', async () => {
    mountList();
    const button = await screen.findByRole('button', { name: /Tyres/ });

    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('true');
    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('false');
  });

  function mountList() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(FindingList, {
      bindings: [
        inputBinding('findings', () => [
          {
            id: 'tyres',
            title: 'Tyres with little profile',
            text: 'Enough for the summer, not for the winter.',
            urgency: 'soon',
            at: { x: 24, y: 76 },
            cost: 200,
          },
          {
            id: 'brakes',
            title: 'Worn brake pads',
            text: 'They still brake, but only for a few weeks.',
            urgency: 'now',
            at: { x: 76, y: 74 },
            cost: 160,
          },
        ]),
      ],
    });
  }
});
