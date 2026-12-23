import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  TimeEntryStatus,
  timeEntryTitle,
} from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import { provideTimeOnProjectsFakes } from '@marketplace/projects/time-on-projects/testing';
import { HourRecordPage } from '../hour-record-page/hour-record-page';

describe(HourRecordPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(timeEntryTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(timeEntryTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(timeEntryTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'recorded' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve' }),
    );

    await expect
      .poll(() => fake.getTimeEntries())
      .toMatchObject([{ status: 'approved' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Clocked in')).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = timeEntryMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: TimeEntryStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideTimeOnProjectsFakes({ timeEntries: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(TimeEntryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(HourRecordPage);
    return fake;
  }
});
