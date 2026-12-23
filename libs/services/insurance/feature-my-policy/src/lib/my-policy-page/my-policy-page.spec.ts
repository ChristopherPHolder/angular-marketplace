import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { QuoteStatus } from '@marketplace/entities/quote/model';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  INSURANCE_API,
  RUNNING_POLICY,
  provideInsuranceFakes,
} from '@marketplace/services/insurance/testing';
import { MyPolicyPage } from './my-policy-page';

describe(MyPolicyPage, () => {
  it('says what is covered and until when', async () => {
    await openPolicy();

    expect((await statOf('Covered up to'))?.textContent).toContain('€1,000');
    expect((await statOf('A month'))?.textContent).toContain('€6.75');
    expect((await statOf('Runs until'))?.textContent).toContain('Jan 10, 2027');
  });

  it('reports a damage and shows what is paid', async () => {
    const api = await openPolicy();
    api.onPost(`${INSURANCE_API}/files/demo:4/damages`, {
      choice: { cover: 'Comfort', kind: 'device', worth: 1000, excess: 150 },
      damages: [
        { id: '1', risk: 'Theft', happenedOn: '2026-03-01', pays: 450 },
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report a damage' }),
    );
    fireEvent.input(await screen.findByLabelText('On which day?'), {
      target: { value: '2026-03-01' },
    });
    await userEvent.type(
      screen.getByLabelText('About what does it cost?'),
      '600',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Report the damage' }),
    );

    const paid = await screen.findByText('We pay');
    expect(paid.closest('ds-list-item')?.textContent).toContain('€450');
    expect(api.writes).toMatchObject([{ body: { risk: 'Theft', cost: 600 } }]);
  });

  it('leads to the offer while nobody said yes', async () => {
    await openPolicy('offered');

    const link = await screen.findByRole('link', { name: 'See the offer' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/overview/service-offer/demo:4',
    );
  });

  const statOf = async (label: string) =>
    (await screen.findByText(label, { selector: 'ds-stat dt' })).closest(
      'ds-stat',
    );

  async function openPolicy(status: QuoteStatus = 'accepted') {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideInsuranceFakes({
          offers: [quoteMother.build({ ...RUNNING_POLICY, status })],
        }),
        provideRouter([
          { path: 'my-policy/:id', component: MyPolicyPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/my-policy/demo:4');
    return TestBed.inject(ApiClientFake);
  }
});
