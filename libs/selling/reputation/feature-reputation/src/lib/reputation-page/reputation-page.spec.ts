import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { Review } from '@marketplace/entities/review/model';
import { reviewMother } from '@marketplace/entities/review/testing';
import { provideReputationFakes } from '@marketplace/selling/reputation/testing';
import { ReputationPage } from './reputation-page';

const review = (
  id: string,
  title: string,
  rating: number,
  answer?: string,
): Review =>
  reviewMother.build({
    id,
    title,
    rating,
    answer,
    status: 'published',
    writtenAt: new Date().toISOString(),
  });

describe(ReputationPage, () => {
  it('says how far it is to a good rating', async () => {
    await openPage([
      review('demo:1', 'Fine', 4, 'Thanks!'),
      review('demo:2', 'Good', 4),
    ]);

    expect(await screen.findByText(/reach 4.5: 2/)).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('50%')).toBeInstanceOf(HTMLElement);
  });

  it('puts the unhappy ones first that wait for an answer', async () => {
    await openPage([
      review('demo:1', 'Lovely', 5),
      review('demo:2', 'Broken', 1),
      review('demo:3', 'Fine', 4, 'Thanks!'),
    ]);

    const waiting = await screen.findByRole('region', {
      name: 'Waiting for your answer',
    });

    expect(
      within(waiting)
        .getAllByRole('listitem')
        .map((item) => /Lovely|Broken|Fine/.exec(item.textContent ?? '')?.[0]),
    ).toEqual(['Broken', 'Lovely']);
  });

  it('knows what helps when nobody has said anything', async () => {
    await openPage([]);

    expect(
      await screen.findByText('Nobody has reviewed you yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  async function openPage(reviews: readonly Review[]) {
    TestBed.configureTestingModule({
      providers: [
        provideReputationFakes({ reviews }),
        provideRouter([{ path: '**', component: ReputationPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
  }
});
