import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  PAPERWORK_API,
  providePaperworkFakes,
} from '@marketplace/services/paperwork/testing';
import { MyPaperworkPage } from './my-paperwork-page';

describe(MyPaperworkPage, () => {
  it('says how many papers are there', async () => {
    await openPaperwork();

    expect(await screen.findByText(/1 of 2 papers are here/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('knows the day once the last one is in', async () => {
    const api = await openPaperwork();
    api.onPost(`${PAPERWORK_API}/files/demo:8/papers`, {
      choice: { job: 'take-off' },
      handedIn: [
        { paper: 'Your identity card', file: 'card.pdf', day: '2026-03-06' },
        { paper: 'The papers it has', file: 'old.pdf', day: '2026-03-09' },
      ],
    });

    await userEvent.upload(
      await screen.findByLabelText(/Hand in\s+The papers it has/),
      new File(['x'], 'old.pdf', { type: 'application/pdf' }),
    );

    // Two working days after Monday the 9th.
    expect(
      await screen.findByText(/It is done on\s+Mar 11, 2026/),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByLabelText(/Hand in|Replace/)).toBeNull();
  });

  it('keeps asking for a paper that didn’t arrive', async () => {
    const api = await openPaperwork();
    api.fail('POST', `${PAPERWORK_API}/files/demo:8/papers`, 422, 'Too large');

    await userEvent.upload(
      await screen.findByLabelText(/Hand in\s+The papers it has/),
      new File(['x'], 'old.pdf', { type: 'application/pdf' }),
    );

    expect(await screen.findByRole('alert')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/1 of 2 papers are here/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  async function openPaperwork(): Promise<ApiClientFake> {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        providePaperworkFakes(),
        provideRouter([
          { path: 'my-paperwork/:id', component: MyPaperworkPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/my-paperwork/demo:8');
    return TestBed.inject(ApiClientFake);
  }
});
