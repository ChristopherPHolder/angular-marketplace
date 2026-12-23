import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FormFlow, FormStep } from '@marketplace/core/forms/util';
import { FormFlowView } from './form-flow-view';

const WHAT: FormStep = {
  name: 'What happened',
  schema: {
    fields: [
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'urgent', label: 'It is urgent', type: 'yes-no' },
    ],
  },
};
const WISH: FormStep = {
  name: 'What you want',
  schema: { fields: [{ name: 'wish', label: 'Your wish', type: 'text' }] },
};

describe(FormFlowView, () => {
  it('sends a short form at once', async () => {
    const { flow, sent } = mountFlow([WHAT]);

    await userEvent.type(await screen.findByLabelText(/Subject/), 'Lamp');
    await userEvent.click(screen.getByRole('button', { name: 'Open it' }));

    expect(sent).toHaveBeenCalledOnce();
    expect(flow.answers()).toMatchObject({ subject: 'Lamp' });
  });

  it('asks step by step and shows everything before sending', async () => {
    const { sent } = mountFlow([WHAT, WISH]);

    await userEvent.type(await screen.findByLabelText(/Subject/), 'Lamp');
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    await userEvent.type(await screen.findByLabelText(/Your wish/), 'Money');
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));

    expect(await screen.findByText('Lamp')).toBeInstanceOf(HTMLElement);
    expect(sent).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Open it' }));
    expect(sent).toHaveBeenCalledOnce();
  });

  it('goes back to a step from the review', async () => {
    const { flow } = mountFlow([WHAT, WISH]);
    flow.next({ subject: 'Lamp' });
    flow.next({ wish: 'Money' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change What happened' }),
    );

    expect(await screen.findByLabelText(/Subject/)).toHaveProperty(
      'value',
      'Lamp',
    );
  });

  it('keeps what was typed when something else on the page fills in the rest', async () => {
    const { flow } = mountFlow([WHAT, WISH]);
    await userEvent.type(await screen.findByLabelText(/Subject/), 'Lamp');

    flow.keep({ urgent: true });

    await expect
      .poll(() => screen.getByRole('checkbox', { name: /urgent/ }))
      .toHaveProperty('checked', true);
    expect(screen.getByLabelText(/Subject/)).toHaveProperty('value', 'Lamp');
  });

  it('goes back by the name of a step, and never ahead of an answer', async () => {
    const { flow } = mountFlow([WHAT, WISH]);
    flow.next({ subject: 'Lamp' });
    await screen.findByLabelText(/Your wish/);
    const lookOver = screen.getByRole('button', { name: /Look it over/ });
    expect(lookOver).toHaveProperty('disabled', true);

    await userEvent.click(
      screen.getByRole('button', { name: /What happened.*Done/ }),
    );

    expect(await screen.findByLabelText(/Subject/)).toHaveProperty(
      'value',
      'Lamp',
    );
  });

  it('does not go on while something is missing', async () => {
    const { flow } = mountFlow([WHAT, WISH]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(flow.step()).toBe(0);
  });

  it('says why sending failed', async () => {
    const { flow } = mountFlow([WHAT]);

    await flow.send(() => Promise.reject(500));

    expect(
      await screen.findByText(/Your answers are still here/),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountFlow(steps: readonly FormStep[]) {
    const flow = new FormFlow(steps);
    const sent = vi.fn<() => void>();
    TestBed.createComponent(FormFlowView, {
      bindings: [
        inputBinding('flow', () => flow),
        inputBinding('submitLabel', () => 'Open it'),
        outputBinding('sent', sent),
      ],
    });
    return { flow, sent };
  }
});
