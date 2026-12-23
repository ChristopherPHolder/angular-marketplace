import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideDisputesFakes } from '@marketplace/operations/disputes/testing';
import { DISPUTE_RULES_DEFAULTS } from '@marketplace/operations/disputes/util';
import { DisputeRulesPage } from './dispute-rules-page';

describe(DisputeRulesPage, () => {
  it('starts with what makes sense anywhere, and keeps what is changed', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideDisputesFakes(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(DisputeRulesPage);

    const days = await screen.findByRole('spinbutton', {
      name: /change their mind/,
    });
    await userEvent.clear(days);
    await userEvent.type(days, '30');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the rules' }),
    );

    await expect
      .poll(() => TestBed.inject(ApiClientFake).writes.at(0)?.body)
      .toEqual({ ...DISPUTE_RULES_DEFAULTS, daysToReturn: 30 });
  });
});
