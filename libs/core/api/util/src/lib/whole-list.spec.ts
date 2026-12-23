import { ListRequest, Page } from './data-source';
import { wholeList } from './whole-list';

describe(wholeList, () => {
  const everything = Array.from({ length: 250 }, (_, index) => index);

  function backend() {
    const pages: number[] = [];
    const list = async ({ page = 1, pageSize = 20 }: ListRequest) => {
      pages.push(page);
      const items = everything.slice((page - 1) * pageSize, page * pageSize);
      return {
        items,
        total: everything.length,
        page,
        pageSize,
      } as Page<number>;
    };
    return { list, pages };
  }

  it('puts all pages together, in order', async () => {
    const { list, pages } = backend();

    expect(await wholeList(list, 1000)).toEqual(everything);
    expect(pages).toEqual([1, 2, 3]);
  });

  it('stops when it is enough', async () => {
    const { list, pages } = backend();

    expect(await wholeList(list, 150)).toHaveLength(150);
    expect(pages).toEqual([1, 2]);
  });
});
