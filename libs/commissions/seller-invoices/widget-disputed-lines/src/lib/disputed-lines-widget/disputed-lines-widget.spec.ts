import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DisputedLinesWidget } from '../disputed-lines-widget/disputed-lines-widget';

describe(DisputedLinesWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountDisputedLines();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountDisputedLines();

    expect((await screen.findAllByText('F-2041')).length).toBeGreaterThan(0);
  });

  function mountDisputedLines(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DisputedLinesWidget);
  }
});
