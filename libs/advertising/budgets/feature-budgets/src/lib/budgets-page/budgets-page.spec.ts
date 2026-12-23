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
  BudgetsSeed,
  provideBudgetsFakes,
} from '@marketplace/advertising/budgets/testing';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
} from '@marketplace/entities/campaign/testing';
import { BudgetsPage } from '../budgets-page/budgets-page';

describe(BudgetsPage, () => {
  it('shows what there is', async () => {
    const campaigns = campaignMother.list(3, {});
    await openPage({ campaigns });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Budgets' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(campaignTitle(campaigns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      campaigns: [
        campaignMother.build({ id: 'demo:1', name: 'Lantern' }),
        campaignMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ campaigns: campaignMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const campaigns = campaignMother.list(1, {});
    await openPage({ campaigns }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CampaignRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(campaignTitle(campaigns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ campaigns: campaignMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(CampaignRepositoryFake).getCampaigns().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = campaignMother.list(2);
    await openPage(
      {
        campaigns: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(campaignTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(campaignTitle(first))).toEqual([]);
  });

  async function openPage(seed: BudgetsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBudgetsFakes(seed),
        provideRouter(
          [{ path: 'page', component: BudgetsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CampaignRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
