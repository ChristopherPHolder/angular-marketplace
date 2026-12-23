import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EscalationContactWidget } from '../escalation-contact-widget/escalation-contact-widget';

describe(EscalationContactWidget, () => {
  it('opens what somebody wants to read', async () => {
    mountEscalationContact();
    const heading = await screen.findByText('Then the service desk');
    expect(heading.closest('details')?.open).toBe(false);

    await userEvent.click(heading);

    await expect.poll(() => heading.closest('details')?.open).toBe(true);
  });

  it('says what matters', async () => {
    mountEscalationContact();

    expect(
      (await screen.findAllByText('First the account manager')).length,
    ).toBeGreaterThan(0);
  });

  function mountEscalationContact(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(EscalationContactWidget);
  }
});
