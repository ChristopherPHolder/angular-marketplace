import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { DamageForm } from './damage-form';

describe(DamageForm, () => {
  it('says what comes back before it is sent', async () => {
    const { sent } = mountForm();

    fireEvent.input(await screen.findByLabelText('On which day?'), {
      target: { value: '2026-03-01' },
    });
    await userEvent.type(
      screen.getByLabelText('About what does it cost?'),
      '600',
    );
    await userEvent.tab();
    expect((await screen.findByText(/You probably get/)).textContent).toContain(
      '€450',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Report the damage' }),
    );

    expect(sent).toHaveBeenCalledExactlyOnceWith({
      risk: 'Theft',
      happenedOn: '2026-03-01',
      cost: 600,
      text: '',
    });
  });

  it('says what is missing instead of sending it', async () => {
    const { sent } = mountForm();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report the damage' }),
    );

    expect(await screen.findByText('Say when it happened')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('Say about what it costs')).toBeInstanceOf(
      HTMLElement,
    );
    expect(sent).not.toHaveBeenCalled();
  });

  function mountForm() {
    const sent = vi.fn();
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    TestBed.createComponent(DamageForm, {
      bindings: [
        inputBinding('choice', () => ({
          cover: 'Comfort',
          kind: 'device',
          worth: 1000,
          claims: 0,
          excess: 150,
        })),
        inputBinding('today', () => '2026-03-09'),
        outputBinding('sent', sent),
      ],
    });
    return { sent };
  }
});
