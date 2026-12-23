import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BackgroundProblemsWidget } from '../background-problems-widget/background-problems-widget';

describe(BackgroundProblemsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountBackgroundProblems();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Plain background' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountBackgroundProblems();

    expect(
      (await screen.findAllByText('Plain background')).length,
    ).toBeGreaterThan(0);
  });

  function mountBackgroundProblems(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BackgroundProblemsWidget);
  }
});
