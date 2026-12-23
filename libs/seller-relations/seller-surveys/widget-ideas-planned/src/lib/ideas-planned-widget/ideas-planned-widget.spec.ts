import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { IdeasPlannedWidget } from '../ideas-planned-widget/ideas-planned-widget';

describe(IdeasPlannedWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountIdeasPlanned();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountIdeasPlanned();

    expect(
      (await screen.findAllByText('Bulk price changes')).length,
    ).toBeGreaterThan(0);
  });

  function mountIdeasPlanned(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(IdeasPlannedWidget);
  }
});
