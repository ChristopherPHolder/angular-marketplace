import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApprovalsSeed,
  provideApprovalsFakes,
} from '@marketplace/business/approvals/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { RequestsToApprovePage } from '../requests-to-approve-page/requests-to-approve-page';

describe(RequestsToApprovePage, () => {
  it('shows what there is', async () => {
    const requisitions = requisitionMother.list(3, { status: 'waiting' });
    await openPage({ requisitions });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Requests to approve',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(requisitionTitle(requisitions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      requisitions: [
        requisitionMother.build({
          id: 'demo:1',
          title: 'Lantern',
          status: 'waiting',
        }),
        requisitionMother.build({
          id: 'demo:2',
          title: 'Compass',
          status: 'waiting',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { requisitions: requisitionMother.list(2, { status: 'waiting' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const requisitions = requisitionMother.list(1, { status: 'waiting' });
    await openPage({ requisitions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RequisitionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(requisitionTitle(requisitions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      requisitions: requisitionMother.list(2, { status: 'waiting' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RequisitionRepositoryFake)
          .getRequisitions()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  async function openPage(seed: ApprovalsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RequestsToApprovePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RequisitionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
