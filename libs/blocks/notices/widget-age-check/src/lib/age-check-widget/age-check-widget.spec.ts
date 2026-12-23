import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  NoticesSeed,
  provideNoticesFakes,
} from '@marketplace/blocks/notices/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AgeCheckWidget } from '../age-check-widget/age-check-widget';

describe(AgeCheckWidget, () => {
  it('asks only once', async () => {
    const storage = mountAgeCheck();

    await userEvent.click(
      await screen.findByRole('button', { name: 'I am 18 or older' }),
    );

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(storage.get('age-check')).toBe(18);
  });

  it('keeps younger people out, and says where they can go', async () => {
    const storage = mountAgeCheck({ options: { elsewhere: 'support/help' } });

    await userEvent.click(
      await screen.findByRole('button', { name: 'I am younger' }),
    );

    expect(
      await screen.findByRole('link', { name: 'Take me somewhere else' }),
    ).toHaveProperty('pathname', '/wheels/support/help');
    expect(storage.get('age-check')).toBeUndefined();
  });

  it('says what matters', async () => {
    mountAgeCheck();

    expect(
      (
        await screen.findAllByRole('button', {
          name: 'I am 18 or older',
          hidden: true,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountAgeCheck({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: NoticesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNoticesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    TestBed.createComponent(AgeCheckWidget);
    return TestBed.inject(BrowserStorageFake);
  }
});
