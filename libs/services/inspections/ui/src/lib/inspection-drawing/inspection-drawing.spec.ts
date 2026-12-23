import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Finding } from '@marketplace/services/inspections/util';
import { InspectionDrawing } from './inspection-drawing';

const FINDINGS: readonly Finding[] = [
  {
    id: 'tyres',
    title: 'Tyres with little profile',
    text: '',
    urgency: 'soon',
    at: { x: 24, y: 76 },
    cost: 200,
  },
  {
    id: 'brakes',
    title: 'Worn brake pads',
    text: '',
    urgency: 'now',
    at: { x: 76, y: 74 },
    cost: 160,
  },
];

describe(InspectionDrawing, () => {
  it('numbers what was found, the most urgent first, where it is', async () => {
    mountDrawing();

    const first = await screen.findByRole('button', {
      name: '1 Worn brake pads',
    });

    expect(first.style.insetInlineStart).toBe('76%');
    expect(
      screen.getByRole('button', { name: '2 Tyres with little profile' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what somebody looks at', async () => {
    const chosen = mountDrawing();

    await userEvent.click(await screen.findByRole('button', { name: /^2/ }));

    expect(chosen).toEqual(['tyres']);
  });

  function mountDrawing() {
    const chosen: string[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(InspectionDrawing, {
      bindings: [
        inputBinding('outline', () => 'vehicle'),
        inputBinding('findings', () => FINDINGS),
        outputBinding<string>('selectedChange', (id) => chosen.push(id)),
      ],
    });
    return chosen;
  }
});
