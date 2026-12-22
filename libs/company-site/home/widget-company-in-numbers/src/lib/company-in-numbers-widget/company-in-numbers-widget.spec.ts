import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { CompanyInNumbersOptions } from '../company-in-numbers-options';
import { CompanyInNumbersWidget } from './company-in-numbers-widget';

const SHIPS = {
  value: 1250,
  label: 'ships found a harbour',
  note: 'Since 2019',
};

describe(CompanyInNumbersWidget, () => {
  it('says each number with how it was counted', async () => {
    mountNumbers({ numbers: [SHIPS], countedOn: '2026-06-30' });

    const label = await screen.findByText('ships found a harbour');
    expect(label.parentElement?.textContent).toMatch(/1,250.*Since 2019/);
    expect(screen.getByText('Counted on June 30, 2026')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what happened since the page is open, once something did', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    onTestFinished(() => void vi.useRealTimers());
    mountNumbers({
      numbers: [SHIPS],
      perHour: 360,
      paceText: '{count} more at {company}',
    });
    await screen.findByText('ships found a harbour');
    expect(screen.queryByText(/more at/)).toBeNull();

    vi.advanceTimersByTime(21_000);

    expect(await screen.findByText('2 more at Tidewater')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('stays silent about a pace nobody measured', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    onTestFinished(() => void vi.useRealTimers());
    mountNumbers({ numbers: [SHIPS], perHour: 0, paceText: '{count} more' });
    await screen.findByText('ships found a harbour');

    vi.advanceTimersByTime(3_600_000);

    await expect.poll(() => screen.queryByText(/ more$/)).toBeNull();
  });

  function mountNumbers(options: Partial<CompanyInNumbersOptions>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ name: 'Tidewater' }),
        provideWidget({ options: { ...options } }),
      ],
    });
    TestBed.createComponent(CompanyInNumbersWidget);
  }
});
