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
import { roleTitle } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';
import { provideQueuesFakes } from '@marketplace/helpdesk/queues/testing';
import { SupportQueuePage } from '../support-queue-page/support-queue-page';

describe(SupportQueuePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(roleTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(roleTitle(ONE));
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

    expect((await screen.findAllByText(roleTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  const ONE = roleMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
  }: {
    readonly id?: string;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideQueuesFakes({ roles: [ONE] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(RoleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SupportQueuePage);
    return fake;
  }
});
