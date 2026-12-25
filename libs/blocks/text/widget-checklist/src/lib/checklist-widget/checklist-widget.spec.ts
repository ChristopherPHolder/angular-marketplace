import { TestBed } from '@angular/core/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { ChecklistWidget } from './checklist-widget';

describe(ChecklistWidget, () => {
  it('counts what is there, and says so of each', async () => {
    mountChecklist({ there: 'Working', missing: 'Disrupted' });

    expect(await screen.findByText('1 of 2')).toBeInstanceOf(HTMLElement);
    expect(screen.getByLabelText('Disrupted')).toBeInstanceOf(Element);
  });

  it('counts what somebody ticks off', async () => {
    mountChecklist({ canTick: true });
    await screen.findByText('0 of 2');

    await userEvent.click(screen.getByRole('checkbox', { name: 'Payments' }));

    expect(await screen.findByText('1 of 2')).toBeInstanceOf(HTMLElement);
  });

  function mountChecklist(options: object) {
    const things = [
      { name: 'Payments', there: false },
      { name: 'Search', there: true, text: 'Since this morning' },
    ];
    TestBed.configureTestingModule({
      providers: [provideWidget({ options: { things, ...options } })],
    });
    TestBed.createComponent(ChecklistWidget);
  }
});
