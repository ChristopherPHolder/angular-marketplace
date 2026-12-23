import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { provideTimelinesFakes } from '@marketplace/customers/timelines/testing';
import { UserStatus, userTitle } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { CustomerTimelinePage } from '../customer-timeline-page/customer-timeline-page';

describe(CustomerTimelinePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(userTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(userTitle(ONE));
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

    expect((await screen.findAllByText(userTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'active' });

    await userEvent.click(await screen.findByRole('button', { name: 'Block' }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    await expect
      .poll(() => fake.getUsers())
      .toMatchObject([{ status: 'blocked' }]);
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write a message' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'message.start', params: { userId: ONE.id } },
    ]);
  });

  const ONE = userMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
    unavailable = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: UserStatus;
    readonly unavailable?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideTimelinesFakes({ users: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(UserRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CustomerTimelinePage);
    return fake;
  }
});
