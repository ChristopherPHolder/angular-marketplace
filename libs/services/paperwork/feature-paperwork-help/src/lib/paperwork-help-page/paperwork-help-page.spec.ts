import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { providePaperworkFakes } from '@marketplace/services/paperwork/testing';
import { PaperworkHelpPage } from './paperwork-help-page';

describe(PaperworkHelpPage, () => {
  it('says what the chosen job needs, and when it is done', async () => {
    await openPage('');

    await userEvent.click(
      await screen.findByRole('radio', { name: /Papers for another country/ }),
    );

    expect(await screen.findByText('The address it goes to')).toBeInstanceOf(
      HTMLElement,
    );
    // Ten working days after a Monday.
    expect(screen.getByText(/Mar 23, 2026/)).toBeInstanceOf(HTMLElement);
  });

  it('asks for the job in the address', async () => {
    const { api, router } = await openPage('?job=take-off');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Let us do it' }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/wheels/services/overview/service-offer/demo:new');
    expect(api.writes).toMatchObject([
      { body: { choice: { job: 'take-off' } } },
    ]);
  });

  async function openPage(query: string) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        providePaperworkFakes(),
        provideRouter([
          { path: 'paperwork', component: PaperworkHelpPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/paperwork${query}`);
    return {
      api: TestBed.inject(ApiClientFake),
      router: TestBed.inject(Router),
    };
  }
});
