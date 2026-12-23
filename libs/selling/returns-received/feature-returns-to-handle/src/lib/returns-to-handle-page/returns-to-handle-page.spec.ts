import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { provideReturnsReceivedFakes } from '@marketplace/selling/returns-received/testing';
import { ReturnsToHandlePage } from './returns-to-handle-page';

describe(ReturnsToHandlePage, () => {
  it('starts with what waits the longest', async () => {
    openPage([claim('Torn cover', 60), claim('Broken lamp', 5)]);

    const [first] = await screen.findAllByRole('link');

    expect(first.textContent).toBe('Broken lamp');
    expect(screen.getByText('Within a day')).toBeInstanceOf(HTMLElement);
  });

  it('shows only whose turn it is', async () => {
    openPage([
      claim('Broken lamp', 5),
      claim('Torn cover', 60, 'waiting-for-buyer'),
    ]);
    await screen.findByText('Torn cover');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Your turn 1' }),
    );

    await expect.poll(() => screen.queryByText('Torn cover')).toBeNull();
    expect(await screen.findByText('Broken lamp')).toBeInstanceOf(HTMLElement);
  });

  it('is happy when nothing waits', async () => {
    openPage([]);

    expect(await screen.findByText('Everybody is happy')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when it can’t load them', async () => {
    openPage([], 500);

    expect(
      await screen.findByText('We couldn’t load the returns'),
    ).toBeInstanceOf(HTMLElement);
  });

  const claim = (
    subject: string,
    hours: number,
    status: Claim['status'] = 'open',
  ): Claim =>
    claimMother.build({
      id: `demo:${subject}`,
      status,
      subject,
      answerBy: new Date(Date.now() + hours * 3_600_000).toISOString(),
    });

  function openPage(claims: readonly Claim[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideReturnsReceivedFakes({ claims })],
    });
    TestBed.inject(ClaimRepositoryFake).refuse(refusal);
    TestBed.createComponent(ReturnsToHandlePage);
  }
});
