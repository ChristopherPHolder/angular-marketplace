import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideWidget } from '@marketplace/core/widgets/util';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { NoticeWidget } from './notice-widget';

describe(NoticeWidget, () => {
  it.each(['alert', 'bar'])(
    'is gone once somebody closed it, as %s',
    async (as) => {
      mountNotice({ as, text: 'We close at noon.' });
      await screen.findByText('We close at noon.', { exact: false });

      await userEvent.click(screen.getByRole('button', { name: 'Close' }));

      await expect
        .poll(() => screen.queryByText('We close at noon.', { exact: false }))
        .toBeNull();
    },
  );

  it('stays where the market wants that', async () => {
    mountNotice({ canClose: false, text: 'We close at noon.' });

    await screen.findByText('We close at noon.', { exact: false });

    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('leads on', async () => {
    mountNotice({ link: 'Opening hours', path: 'stores/directory' });

    const link = await screen.findByRole('link', { name: 'Opening hours' });

    await expect
      .poll(() => link.getAttribute('href'))
      .toContain('stores/directory');
  });

  function mountNotice(options: object) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(NoticeWidget);
  }
});
