import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideInspectionFakes } from '@marketplace/services/inspections/testing';
import { BookAnInspectionPage } from './book-an-inspection-page';

describe(BookAnInspectionPage, () => {
  it('leaves out when inspectors are somewhere else', async () => {
    await openPage('?listing=demo:7&plan=look');

    // From nine to ten somebody else is visited.
    await expect.poll(() => disabledTimes()).toEqual(['9:00 AM', '9:30 AM']);
  });

  it('books the plan, the day and the time somebody chose', async () => {
    const { api, router } = await openPage('?listing=demo:7&plan=look');

    await userEvent.click(
      await screen.findByRole('radio', { name: /The full check/ }),
    );
    await userEvent.click(
      await screen.findByRole('radio', { name: '2:00 PM' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Book this visit' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/services/inspections/inspection/demo:new');
    expect(api.writes).toMatchObject([
      {
        body: {
          plan: 'check',
          listingId: 'demo:7',
          day: '2026-03-10',
          time: '14:00',
        },
      },
    ]);
  });

  it('forgets a time that somebody else has by now', async () => {
    await openPage('?listing=demo:7&plan=look&time=09:30');

    expect(await screen.findByText('Choose a time')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.getByRole('button', { name: 'Book this visit' }),
    ).toHaveProperty('disabled', true);
  });

  it('says how to start when it is about nothing', async () => {
    await openPage('');

    expect(await screen.findByText('What should we look at?')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const disabledTimes = () =>
    screen
      .queryAllByRole<HTMLInputElement>('radio', { name: /[AP]M$/ })
      .filter((radio) => radio.disabled)
      .map((radio) => radio.closest('label')?.textContent?.trim());

  async function openPage(query: string) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideInspectionFakes({
          listings: [listingMother.build({ id: 'demo:7', title: 'Comet 3' })],
        }),
        provideRouter([
          { path: 'inspections', component: BookAnInspectionPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/inspections${query}`);
    return {
      api: TestBed.inject(ApiClientFake),
      router: TestBed.inject(Router),
    };
  }
});
