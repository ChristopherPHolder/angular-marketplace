import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';

/** An answer, or for several checkboxes the ones to tick. */
export type Answer = string | number | boolean | readonly string[];

/**
 * Fills in a form the way a person does, by the labels they see:
 * `await fillInForm({ Rooms: 3, Heating: 'Gas', Extras: ['Lift'] })`.
 */
export async function fillInForm(
  answers: Readonly<Record<string, Answer>>,
): Promise<void> {
  for (const [label, answer] of Object.entries(answers)) {
    // Fields say "(optional)" behind their label.
    const name = new RegExp(`^${escape(label)}( \\(|$)`);
    // A step of a longer form may be called like the question in it.
    const control = await screen.findByLabelText(name, {
      selector: ':not(ds-step)',
    });
    await answerOne(control, answer);
  }
}

async function answerOne(control: HTMLElement, answer: Answer): Promise<void> {
  if (control.getAttribute('role') === 'group') {
    for (const option of Array.isArray(answer) ? answer : [answer]) {
      await userEvent.click(within(control).getByLabelText(String(option)));
    }
  } else if (control instanceof HTMLSelectElement) {
    await userEvent.selectOptions(control, String(answer));
  } else if (typeof answer === 'boolean') {
    const isTicked = (control as HTMLInputElement).checked;
    if (isTicked !== answer) await userEvent.click(control);
  } else {
    await userEvent.clear(control);
    if (answer !== '') await userEvent.type(control, String(answer));
  }
}

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
