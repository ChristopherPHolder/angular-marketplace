import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SuccessorGapsWidget } from '../successor-gaps-widget/successor-gaps-widget';

describe(SuccessorGapsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountSuccessorGaps();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Name a successor' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSuccessorGaps();

    expect(
      (await screen.findAllByText('Name a successor')).length,
    ).toBeGreaterThan(0);
  });

  function mountSuccessorGaps(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SuccessorGapsWidget);
  }
});
