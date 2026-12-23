import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  PartnersSeed,
  providePartnersFakes,
} from '@marketplace/marketing/partners/testing';
import { PartnerLinkWidget } from '../partner-link-widget/partner-link-widget';

const partner = partnerMother.build({ id: 'demo:1', status: 'active' });

describe(PartnerLinkWidget, () => {
  it('leads to all about it', async () => {
    mountPartnerLink();

    const link = await screen.findByRole('link', {
      name: 'Open partner of the moment',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/marketing/partners');
  });

  it('disappears when there is nothing to show', async () => {
    mountPartnerLink({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no partners');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPartnerLink({ seed: { partners: [] } });

    const words = await screen.findByText('There are no partners');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPartnerLink({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPartnerLink();

    expect(
      (await screen.findAllByText(partnerTitle(partner))).length,
    ).toBeGreaterThan(0);
  });

  function mountPartnerLink({
    seed = { partners: [partner] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PartnersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePartnersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PartnerLinkWidget);
    return repository;
  }
});
