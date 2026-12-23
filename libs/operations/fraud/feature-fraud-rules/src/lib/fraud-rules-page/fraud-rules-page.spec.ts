import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  fraudMother,
  provideFraudFakes,
} from '@marketplace/operations/fraud/testing';
import { FraudRulesPage } from './fraud-rules-page';

const PAST = [
  fraudMother.past({ payerName: 'Nia Holt', wentWrong: true }, { risk: 90 }),
  fraudMother.past({ payerName: 'Otto Lind' }, { sharedMeans: 2 }),
  fraudMother.past(),
];

describe(FraudRulesPage, () => {
  it('shows what a change does before anybody is bothered by it', async () => {
    const { api } = await mountPage();
    expect(found()).toEqual(['0', '1']);

    await openRule('The bank has doubts');
    slide('Points', '60');

    await expect.poll(found).toEqual(['1 (+1 from now)', '0 (-1 from now)']);
    expect(screen.getByText(/Nia Holt/)).toBeTruthy();
    expect(api.writes).toEqual([]);
  });

  it('saves what was changed', async () => {
    const { api } = await mountPage();
    expect(save().disabled).toBe(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Much more than usual' }),
    );
    await userEvent.click(save());

    await expect
      .poll(() => api.writes.at(0)?.body)
      .toMatchObject({
        rules: expect.arrayContaining([
          expect.objectContaining({ id: 'unusual', isOn: false }),
        ]),
      });
    await expect.poll(() => save().disabled).toBe(true);
  });

  it('builds a rule that wasn’t there before', async () => {
    await mountPage();

    await userEvent.click(screen.getByRole('button', { name: 'Add a rule' }));
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Name' }),
      'Large amounts',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add a line' }));
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));

    const card = screen
      .getByRole('heading', { name: 'Large amounts' })
      .closest<HTMLElement>('operations-rule-card');
    expect(card?.textContent).toContain('Amount is more than 0');
    expect(card?.textContent).toContain('found 3 before');
  });

  async function mountPage() {
    TestBed.configureTestingModule({
      providers: [
        provideFraudFakes({ past: PAST }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(FraudRulesPage);
    await screen.findByText(/With the last 3 payments/);
    return { api: TestBed.inject(ApiClientFake) };
  }

  /** Fraud found, and fraud missed. */
  const found = () =>
    ['Fraud found', 'Fraud missed'].map((label) =>
      screen
        .getByText(label)
        .nextElementSibling?.textContent?.replace(/\s+/g, ' ')
        .trim(),
    );

  const save = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Save the rules' });

  async function openRule(name: string): Promise<void> {
    const card = screen
      .getByRole('heading', { name })
      .closest<HTMLElement>('operations-rule-card');
    await userEvent.click(
      within(card as HTMLElement).getByRole('button', { name: 'Change' }),
    );
  }

  function slide(label: string, value: string): void {
    const slider = screen.getByRole<HTMLInputElement>('slider', {
      name: label,
    });
    slider.value = value;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  }
});
