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
  PartnersSeed,
  providePartnersFakes,
} from '@marketplace/company-site/partners/testing';
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import { FindAPartnerPage } from '../find-a-partner-page/find-a-partner-page';

describe(FindAPartnerPage, () => {
  it('shows what there is', async () => {
    const partners = partnerMother.list(3, { status: 'active' });
    await openPage({ partners });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Find a partner' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(partnerTitle(partners[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      partners: [
        partnerMother.build({
          id: 'demo:1',
          name: 'Lantern',
          status: 'active',
        }),
        partnerMother.build({
          id: 'demo:2',
          name: 'Compass',
          status: 'active',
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
      { partners: partnerMother.list(2, { status: 'active' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const partners = partnerMother.list(1, { status: 'active' });
    await openPage({ partners }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PartnerRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(partnerTitle(partners[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: PartnersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePartnersFakes(seed),
        provideRouter(
          [{ path: 'page', component: FindAPartnerPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PartnerRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
