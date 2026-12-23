import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ticketTitle } from '@marketplace/entities/ticket/model';
import {
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import {
  EntrySeed,
  provideEntryFakes,
} from '@marketplace/venues/entry/testing';
import { TicketCheckPage } from '../ticket-check-page/ticket-check-page';

describe(TicketCheckPage, () => {
  it('shows the newest', async () => {
    openPage({ tickets: [ticketMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          ticketTitle(ticketMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ tickets: ticketMother.list(3, { status: 'reserved' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Held for a moment')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ tickets: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(ticketTitle(ticketMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Entry gates/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/venues/entry/entry-gates');
  });

  function openPage(seed: EntrySeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideEntryFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(TicketRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TicketCheckPage);
    return fake;
  }
});
