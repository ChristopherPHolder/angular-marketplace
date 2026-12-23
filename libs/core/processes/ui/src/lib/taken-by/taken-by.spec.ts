import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TakenBy } from './taken-by';

describe(TakenBy, () => {
  it('lets somebody take what nobody has', async () => {
    const said = mountTakenBy({ canTake: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I’ll do it' }),
    );

    expect(said).toEqual(['taken']);
  });

  it('says who has it, and lets others take over', async () => {
    mountTakenBy({ name: 'Dora', canTake: true });

    await expect(
      screen.findByText('Dora looks after this.'),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('button', { name: 'Take over' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('takes back what is mine', async () => {
    const said = mountTakenBy({
      name: 'Dora',
      isMine: true,
      canTake: true,
      canGiveBack: true,
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Give it back' }),
    );

    expect(said).toEqual(['given back']);
  });

  it('offers nothing to people who only look', async () => {
    mountTakenBy({});

    await screen.findByText('Nobody looks after this yet.');
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountTakenBy(inputs: Readonly<Record<string, unknown>>) {
    const said: string[] = [];
    TestBed.createComponent(TakenBy, {
      bindings: [
        ...Object.entries(inputs).map(([name, value]) =>
          inputBinding(name, () => value),
        ),
        outputBinding('taken', () => said.push('taken')),
        outputBinding('givenBack', () => said.push('given back')),
      ],
    });
    return said;
  }
});
