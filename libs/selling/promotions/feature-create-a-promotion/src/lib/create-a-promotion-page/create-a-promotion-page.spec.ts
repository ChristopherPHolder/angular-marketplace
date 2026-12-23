import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { providePromotionsFakes } from '@marketplace/selling/promotions/testing';
import { addDays, toDay } from '@marketplace/toolkit/dates';
import { CreateAPromotionPage } from './create-a-promotion-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const today = toDay(new Date());
const on = (days: number) => `${addDays(today, days)}T00:00:00.000Z`;

describe(CreateAPromotionPage, () => {
  it('starts one today, and shows new prices before that', async () => {
    const fake = await openPage();

    await userEvent.type(await screen.findByLabelText('Name'), 'Spring days');
    const check = await screen.findByText('Harbour lamp');
    expect(check.parentElement?.textContent).toContain('€72');
    await press('Start now');

    await expect.poll(() => fake.getPromotions()).toHaveLength(1);
    expect(fake.getPromotions()[0]).toMatchObject({
      name: 'Spring days',
      status: 'active',
      percentage: 10,
      startsAt: on(0),
    });
  });

  it('says what is missing only after somebody tried', async () => {
    const fake = await openPage();
    await screen.findByLabelText('Name');
    expect(screen.queryByText('Give it a name')).toBeNull();

    await press('Start now');

    expect(await screen.findByText('Give it a name')).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.getPromotions()).toEqual([]);
  });

  it('suggests a code, and warns about half price', async () => {
    await openPage();
    await userEvent.type(await screen.findByLabelText('Name'), 'Spring days');
    const percent = screen.getByLabelText('How many percent');
    await userEvent.clear(percent);
    await userEvent.type(percent, '60');
    await userEvent.tab();
    await userEvent.click(
      screen.getByRole('switch', { name: 'Only for people with a code' }),
    );

    expect(await screen.findByLabelText('Code')).toHaveProperty(
      'value',
      'SPRING60',
    );
    expect(await screen.findByText(/cost less than half/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('goes on with a draft, and takes its code away', async () => {
    const draft = promotionMother.build({
      id: 'demo:7',
      status: 'draft',
      name: 'Regulars',
      kind: 'percentage',
      percentage: 20,
      code: 'REGULARS',
      startsAt: on(3),
      endsAt: on(9),
    });
    const fake = await openPage('?id=demo:7', [draft]);

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Only for people with a code',
      }),
    );
    await press('Plan the promotion');

    await expect
      .poll(() => fake.getPromotions())
      .toMatchObject([{ name: 'Regulars', status: 'planned' }]);
    expect(fake.getPromotions()[0].code).toBeUndefined();
  });

  it('does the same again, and says what else runs then', async () => {
    const all = [
      promotionMother.build({
        id: 'demo:7',
        status: 'ended',
        name: 'Regulars',
        startsAt: on(-30),
        endsAt: on(-20),
      }),
      promotionMother.build({
        id: 'demo:8',
        status: 'active',
        name: 'Clearance',
        startsAt: on(-3),
        endsAt: on(5),
      }),
    ];
    const fake = await openPage('?like=demo:7', all);

    const notice = await screen.findByText(/At the same time you have/);
    expect(
      within(notice.closest('ds-alert') as HTMLElement).getByText(/Clearance/),
    ).toBeInstanceOf(HTMLElement);
    await press('Save as a draft');

    await expect.poll(() => fake.getPromotions()).toHaveLength(3);
    expect(
      fake.getPromotions().find(({ status }) => status === 'draft'),
    ).toMatchObject({ name: 'Regulars', startsAt: on(0) });
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function openPage(
    query = '',
    promotions: ReturnType<typeof promotionMother.build>[] = [],
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePromotionsFakes({
          promotions,
          listings: [
            listingMother.build({
              id: 'demo:1',
              title: 'Harbour lamp',
              status: 'live',
              price: euros(80),
            }),
          ],
        }),
        provideRouter([{ path: '**', component: CreateAPromotionPage }]),
      ],
    });
    await RouterTestingHarness.create(`/new${query}`);
    return TestBed.inject(PromotionRepositoryFake);
  }
});
