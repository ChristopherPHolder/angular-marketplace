import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { userMother } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import { CASE_KIND } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { RecordListWidget } from './record-list-widget';

const [first, second, third] = [
  caseMother.build({
    id: 'demo:1',
    subject: 'A late parcel',
    status: 'open',
    openedAt: '2026-03-01T10:00:00Z',
    assigneeId: 'demo:7',
  }),
  caseMother.build({
    id: 'demo:2',
    subject: 'A broken lamp',
    status: 'open',
    openedAt: '2026-03-02T10:00:00Z',
    assigneeId: 'demo:8',
  }),
  caseMother.build({
    id: 'demo:3',
    subject: 'A lost key',
    status: 'solved',
    openedAt: '2026-03-03T10:00:00Z',
    assigneeId: 'demo:7',
  }),
];

describe(RecordListWidget, () => {
  it.each(['rows', 'grid', 'carousel', 'table'])(
    'lists what fits, in the order the market wants, as %s',
    async (as) => {
      mountList({ as, sort: '-openedAt', filters: OPEN });

      await screen.findAllByText(CASE_KIND.titleOf(second));

      const page = document.body.textContent ?? '';
      expect(page.indexOf(CASE_KIND.titleOf(second))).toBeLessThan(
        page.indexOf(CASE_KIND.titleOf(first)),
      );
      expect(page).not.toContain(CASE_KIND.titleOf(third));
    },
  );

  it('shows no more than the market wants', async () => {
    mountList({ count: 1, sort: 'openedAt' });

    await screen.findAllByText(CASE_KIND.titleOf(first));

    expect(screen.queryByText(CASE_KIND.titleOf(second))).toBeNull();
  });

  it('keeps to what belongs to whoever is signed in', async () => {
    mountList({ mine: 'assigneeId' });

    await screen.findAllByText(CASE_KIND.titleOf(first));

    expect(
      screen.getAllByText(CASE_KIND.titleOf(third)).length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText(CASE_KIND.titleOf(second))).toBeNull();
  });

  it.each(['rows', 'table'])(
    'leads to the page about one, as %s',
    async (as) => {
      mountList({ as, link: 'helpdesk/home/ticket-file' });

      const [link] = await screen.findAllByRole('link', {
        name: new RegExp(CASE_KIND.titleOf(first)),
      });

      expect(link.getAttribute('href')).toContain(
        'helpdesk/home/ticket-file/demo:1',
      );
    },
  );

  it('leaves the heading to a tab around it', async () => {
    mountList({ title: 'My queue' }, { label: 'In a tab' });

    await screen.findAllByText(CASE_KIND.titleOf(first));

    expect(screen.queryByRole('heading', { name: 'My queue' })).toBeNull();
  });

  it.each([
    { whenEmpty: 'hide', isHidden: true },
    { whenEmpty: 'say', isHidden: false },
  ])('has nothing to show: $whenEmpty', async ({ whenEmpty, isHidden }) => {
    mountList({ filters: CLOSED, empty: 'Your queue is empty', whenEmpty });

    const words = await screen.findByText('Your queue is empty');

    await expect.poll(() => words.closest('[hidden]') !== null).toBe(isHidden);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountList({}, {}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });
    expect(screen.getByText('We couldn’t load the cases')).toBeInstanceOf(
      HTMLElement,
    );

    repository.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(CASE_KIND.titleOf(first))).length,
    ).toBeGreaterThan(0);
  });

  const OPEN = [{ name: 'status', value: 'open' }];
  const CLOSED = [{ name: 'status', value: 'closed' }];

  function mountList(options: object, placed: object = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: { kind: 'case', ...options }, ...placed }),
        provideCaseRepositoryFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(Session).use(userMother.buyer({ id: 'demo:7' }));
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.set([first, second, third]);
    repository.refuse(refusal);
    TestBed.createComponent(RecordListWidget);
    return repository;
  }
});
